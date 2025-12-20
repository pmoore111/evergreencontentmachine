import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Social Media Posts Schema
export const socialPosts = pgTable("social_posts", {
  id: serial("id").primaryKey(),
  trade: text("trade").notNull(), // hvac, plumbing, electrical, gc, led
  quarter: text("quarter").notNull(), // Q1, Q2, Q3, Q4
  month: text("month").notNull(), // January, February, etc.
  weekNumber: integer("week_number").notNull(), // 1-4
  platform: text("platform").notNull(), // facebook, instagram, tiktok, youtube, x
  title: text("title").notNull(),
  content: text("content").notNull(),
  hashtags: jsonb("hashtags").$type<string[]>().notNull(),
  bestTime: text("best_time").notNull(),
  imagePrompt: text("image_prompt"),
  videoPrompt: text("video_prompt"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertSocialPostSchema = createInsertSchema(socialPosts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type SocialPost = typeof socialPosts.$inferSelect;
export type InsertSocialPost = z.infer<typeof insertSocialPostSchema>;
