import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { TradeSelector, Trade } from "@/components/ui/trade-selector";
import { QuarterSelector, Quarter } from "@/components/ui/quarter-selector";
import { getContent, ContentData, Platform } from "@/lib/content-generator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Share2, Copy, Sparkles, Facebook, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_industrial_blueprint_background.png";

const platformIcons: Record<Platform, React.ReactNode> = {
  facebook: <Facebook className="h-4 w-4" />,
  instagram: <Instagram className="h-4 w-4" />,
  tiktok: <Sparkles className="h-4 w-4" />,
  youtube: <Youtube className="h-4 w-4" />,
  x: <Twitter className="h-4 w-4" />,
};

const platformLabels: Record<Platform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X (Twitter)",
};

const platformColors: Record<Platform, string> = {
  facebook: "bg-blue-600",
  instagram: "bg-pink-600",
  tiktok: "bg-black",
  youtube: "bg-red-600",
  x: "bg-black",
};

export default function Home() {
  const [selectedTrade, setSelectedTrade] = useState<Trade>("hvac");
  const [selectedQuarter, setSelectedQuarter] = useState<Quarter>("Q1");
  const [content, setContent] = useState<ContentData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Simulate generation delay for effect
    setIsGenerating(true);
    const timer = setTimeout(() => {
      setContent(getContent(selectedTrade, selectedQuarter));
      setIsGenerating(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedTrade, selectedQuarter]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      {/* Hero Section */}
      <div className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden bg-accent">
        <div 
          className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-accent/80 via-accent/50 to-background z-10" />
        
        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4 tracking-tight drop-shadow-lg">
              The Evergreen Content Machine
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
              Generate strategic quarterly campaigns and social media content tailored for your trade.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="container mx-auto px-4 -mt-20 relative z-30 mb-12">
        <Card className="border-t-4 border-t-primary shadow-xl bg-card">
          <CardContent className="p-6 md:p-8 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Step 1</span>
                <h3 className="text-lg font-heading font-semibold text-foreground">Select Your Trade</h3>
              </div>
              <TradeSelector selected={selectedTrade} onSelect={setSelectedTrade} />
            </div>

            <div className="w-full h-px bg-border" />

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Step 2</span>
                <h3 className="text-lg font-heading font-semibold text-foreground">Select Quarter</h3>
              </div>
              <QuarterSelector selected={selectedQuarter} onSelect={setSelectedQuarter} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 pb-24">
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-muted-foreground font-heading tracking-wide">Constructing Content Strategy...</p>
            </motion.div>
          ) : content ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              {/* Main Campaign Card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-10 w-2 bg-primary rounded-full" />
                    <h2 className="text-3xl font-heading font-bold text-foreground">Quarterly Campaign Strategy</h2>
                  </div>
                </div>

                <Card className="lg:col-span-3 bg-accent text-accent-foreground overflow-hidden relative border-none shadow-2xl">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Sparkles className="w-64 h-64" />
                  </div>
                  <CardHeader className="relative z-10 pb-2">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs font-bold tracking-wider uppercase border border-white/20">
                        {selectedTrade} • {selectedQuarter}
                      </span>
                    </div>
                    <CardTitle className="text-4xl md:text-5xl font-heading mb-4 text-white">
                      {content.campaignTitle}
                    </CardTitle>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {content.months.map((month) => (
                        <span key={month} className="text-sm bg-white/10 px-3 py-1 rounded-full border border-white/20">
                          {month}
                        </span>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-4xl mb-6">
                      {content.campaignDescription}
                    </p>
                    <div className="flex gap-4">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold tracking-wide border-none">
                        <Download className="mr-2 h-4 w-4" /> Download Strategy PDF
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Weekly Social Media Content */}
              <div>
                <div className="flex items-center gap-4 mb-8">
                   <div className="h-10 w-2 bg-secondary rounded-full" />
                   <h2 className="text-3xl font-heading font-bold text-foreground">Weekly Social Media Content</h2>
                </div>
                
                {/* Weeks Tabs */}
                <Tabs defaultValue="week-1" className="w-full">
                  <TabsList className="grid w-full gap-2 grid-cols-2 md:grid-cols-4 mb-8">
                    {content.weeks.map((week) => (
                      <TabsTrigger key={`week-${week.weekNumber}`} value={`week-${week.weekNumber}`} className="text-xs md:text-sm">
                        Week {week.weekNumber}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {content.weeks.map((week) => (
                    <TabsContent key={`week-${week.weekNumber}`} value={`week-${week.weekNumber}`} className="space-y-6">
                      <div className="bg-muted/30 p-4 rounded-lg border border-border mb-6">
                        <p className="text-sm text-muted-foreground font-medium">
                          Week {week.weekNumber} Features <strong>{week.posts.length}</strong> social media posts across all major platforms
                        </p>
                      </div>

                      {/* Platform Grid for this week */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {week.posts.map((post, idx) => (
                          <motion.div
                            key={`${week.weekNumber}-${post.platform}-${idx}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-muted hover:border-l-primary group overflow-hidden">
                              {/* Platform Header */}
                              <div className={`${platformColors[post.platform]} text-white px-4 py-3 flex items-center gap-2`}>
                                {platformIcons[post.platform]}
                                <span className="font-bold text-sm">{platformLabels[post.platform]}</span>
                              </div>

                              <CardHeader className="pb-3">
                                <CardTitle className="text-lg font-heading text-foreground group-hover:text-primary transition-colors">
                                  {post.title}
                                </CardTitle>
                                <div className="text-xs text-muted-foreground font-medium mt-2">
                                  Best posted: {post.bestTime}
                                </div>
                              </CardHeader>

                              <CardContent className="flex-1 flex flex-col gap-4">
                                {/* Post Content */}
                                <div className="bg-muted/40 p-3 rounded border border-border text-sm leading-relaxed whitespace-pre-wrap">
                                  {post.content}
                                </div>

                                {/* Hashtags */}
                                <div>
                                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Suggested Hashtags:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {post.hashtags.map((tag) => (
                                      <span key={tag} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full border border-primary/20 font-medium">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {/* Image/Video Prompt */}
                                {post.imagePrompt && (
                                  <div className="mt-auto pt-4 border-t border-border">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Visual Idea:</p>
                                    <div className="bg-accent/5 p-3 rounded text-xs text-muted-foreground italic border border-accent/20">
                                      📷 {post.imagePrompt}
                                    </div>
                                  </div>
                                )}

                                {post.videoPrompt && (
                                  <div className="mt-auto pt-4 border-t border-border">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Video Idea:</p>
                                    <div className="bg-accent/5 p-3 rounded text-xs text-muted-foreground italic border border-accent/20">
                                      🎬 {post.videoPrompt}
                                    </div>
                                  </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                                  <Button variant="outline" size="sm" className="flex-1 hover:border-primary hover:text-primary text-xs">
                                    <Copy className="mr-1 h-3 w-3" /> Copy
                                  </Button>
                                  <Button variant="outline" size="sm" className="flex-1 hover:border-primary hover:text-primary text-xs">
                                    <Share2 className="mr-1 h-3 w-3" /> Schedule
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>

              {/* Summary Stats */}
              <Card className="bg-muted/30 border-2 border-border">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-heading font-bold text-primary">{content.weeks.length}</div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Weeks Planned</p>
                    </div>
                    <div>
                      <div className="text-3xl font-heading font-bold text-accent">{content.weeks.reduce((sum, w) => sum + w.posts.length, 0)}</div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Total Posts</p>
                    </div>
                    <div>
                      <div className="text-3xl font-heading font-bold text-secondary">{content.months.length}</div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Months Covered</p>
                    </div>
                    <div>
                      <div className="text-3xl font-heading font-bold text-primary">5</div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Platforms</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
