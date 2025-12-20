import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get posts for a specific month
  app.get("/api/posts/:trade/:quarter/:month", async (req, res) => {
    try {
      const { trade, quarter, month } = req.params;
      const posts = await storage.getSocialPosts(trade, quarter, month);
      
      // Group posts by week
      const weeks = posts.reduce((acc, post) => {
        if (!acc[post.weekNumber]) {
          acc[post.weekNumber] = [];
        }
        acc[post.weekNumber].push(post);
        return acc;
      }, {} as Record<number, typeof posts>);

      res.json({ weeks });
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  // Generate content for a specific month using OpenAI
  app.post("/api/generate/:trade/:quarter/:month", async (req, res) => {
    try {
      const { trade, quarter, month } = req.params;
      
      // Check if content already exists
      const existingPosts = await storage.getSocialPosts(trade, quarter, month);
      if (existingPosts.length > 0) {
        return res.json({ 
          message: "Content already exists", 
          generated: false,
          count: existingPosts.length 
        });
      }

      // Generate content using OpenAI
      const prompt = `Generate 4 weeks of detailed social media content for ${trade} contractors for ${month} (${quarter}).
      
For each of the 4 weeks, create 8 social media posts (one for each platform: Facebook, Facebook Stories, Instagram, TikTok, YouTube, YouTube Shorts, X/Twitter, LinkedIn).

Platform guidelines:
- facebook: Regular feed posts with engaging content
- facebook_stories: Short, vertical, ephemeral story content (24hr)
- instagram: Visual-focused feed posts
- tiktok: Trendy, short-form video content
- youtube: Long-form educational/entertaining video content
- youtube_shorts: Vertical short-form video (under 60 seconds)
- x: Concise, punchy tweets
- linkedin: Professional, business-focused content

Each post should include:
- Platform-specific title
- Detailed content optimized for that platform
- 4 relevant hashtags
- Best posting time (e.g., "Mon 10 AM")
- Image or video prompt suggestion

Return ONLY valid JSON in this exact format (no markdown, no extra text):
{
  "weeks": [
    {
      "weekNumber": 1,
      "posts": [
        {
          "platform": "facebook",
          "title": "...",
          "content": "...",
          "hashtags": ["#...", "#...", "#...", "#..."],
          "bestTime": "Mon 10 AM",
          "imagePrompt": "...",
          "videoPrompt": null
        }
      ]
    }
  ]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          {
            role: "system",
            content: "You are a social media content strategist specializing in contractor marketing. Generate detailed, engaging content that resonates with homeowners and business owners."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 8000,
      });

      const generatedContent = JSON.parse(response.choices[0]?.message?.content || "{}");
      
      // Save to database
      const postsToInsert = [];
      for (const week of generatedContent.weeks || []) {
        for (const post of week.posts || []) {
          postsToInsert.push({
            trade,
            quarter,
            month,
            weekNumber: week.weekNumber,
            platform: post.platform,
            title: post.title,
            content: post.content,
            hashtags: post.hashtags,
            bestTime: post.bestTime,
            imagePrompt: post.imagePrompt || null,
            videoPrompt: post.videoPrompt || null,
          });
        }
      }

      const createdPosts = await storage.createManyPosts(postsToInsert);
      
      res.json({ 
        message: "Content generated successfully", 
        generated: true,
        count: createdPosts.length 
      });
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(500).json({ error: "Failed to generate content" });
    }
  });

  // Get all posts for a quarter (grouped by month)
  app.get("/api/posts/:trade/:quarter", async (req, res) => {
    try {
      const { trade, quarter } = req.params;
      const posts = await storage.getAllPostsForQuarter(trade, quarter);
      
      // Group by month
      const months = posts.reduce((acc, post) => {
        if (!acc[post.month]) {
          acc[post.month] = [];
        }
        acc[post.month].push(post);
        return acc;
      }, {} as Record<string, typeof posts>);

      res.json({ months });
    } catch (error) {
      console.error("Error fetching quarter posts:", error);
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  return httpServer;
}
