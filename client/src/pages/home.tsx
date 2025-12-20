import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { TradeSelector, Trade } from "@/components/ui/trade-selector";
import { QuarterSelector, Quarter } from "@/components/ui/quarter-selector";
import { MonthSelector, Month } from "@/components/ui/month-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Copy, Sparkles, Facebook, Instagram, Youtube, Twitter, Check, Linkedin, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import heroBg from "@assets/generated_images/abstract_industrial_blueprint_background.png";

type Platform = "facebook" | "facebook_stories" | "instagram" | "tiktok" | "youtube" | "youtube_shorts" | "x" | "twitter" | "linkedin";

interface SocialPost {
  id: number;
  trade: string;
  quarter: string;
  month: string;
  weekNumber: number;
  platform: Platform;
  title: string;
  content: string;
  hashtags: string[];
  bestTime: string;
  imagePrompt: string | null;
  videoPrompt: string | null;
}

const platformIcons: Record<Platform, React.ReactNode> = {
  facebook: <Facebook className="h-4 w-4" />,
  facebook_stories: <BookOpen className="h-4 w-4" />,
  instagram: <Instagram className="h-4 w-4" />,
  tiktok: <Sparkles className="h-4 w-4" />,
  youtube: <Youtube className="h-4 w-4" />,
  youtube_shorts: <Youtube className="h-4 w-4" />,
  x: <Twitter className="h-4 w-4" />,
  twitter: <Twitter className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
};

const platformLabels: Record<Platform, string> = {
  facebook: "Facebook",
  facebook_stories: "FB Stories",
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  youtube_shorts: "YT Shorts",
  x: "X (Twitter)",
  twitter: "X (Twitter)",
  linkedin: "LinkedIn",
};

const platformColors: Record<Platform, string> = {
  facebook: "bg-blue-600",
  facebook_stories: "bg-blue-500",
  instagram: "bg-pink-600",
  tiktok: "bg-[#25F4EE]",
  youtube: "bg-red-600",
  youtube_shorts: "bg-red-500",
  x: "bg-black",
  twitter: "bg-black",
  linkedin: "bg-[#0A66C2]",
};

function CopyButton({ post, weekNum }: { post: SocialPost; weekNum: string }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    const textToCopy = `${post.title}\n\n${post.content}\n\n${post.hashtags.join(" ")}`;
    
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      toast({
        title: "Copied!",
        description: `${platformLabels[post.platform]} post copied to clipboard`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <Button 
      variant="outline" 
      size="sm" 
      className="w-full hover:border-primary hover:text-primary text-xs" 
      onClick={handleCopy}
      data-testid={`button-copy-${post.platform}-week${weekNum}`}
    >
      {copied ? (
        <>
          <Check className="mr-1 h-3 w-3 text-green-500" /> Copied!
        </>
      ) : (
        <>
          <Copy className="mr-1 h-3 w-3" /> Copy Post
        </>
      )}
    </Button>
  );
}

export default function Home() {
  const [selectedTrade, setSelectedTrade] = useState<Trade>("hvac");
  const [selectedQuarter, setSelectedQuarter] = useState<Quarter>("Q1");
  const [selectedMonth, setSelectedMonth] = useState<Month>("January");
  const [weeks, setWeeks] = useState<Record<number, SocialPost[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasContent, setHasContent] = useState(false);

  // Update month when quarter changes
  useEffect(() => {
    const quarterMonths: Record<Quarter, Month> = {
      Q1: "January",
      Q2: "April",
      Q3: "July",
      Q4: "October",
    };
    setSelectedMonth(quarterMonths[selectedQuarter]);
  }, [selectedQuarter]);

  // Fetch content when month changes
  useEffect(() => {
    async function fetchContent() {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/posts/${selectedTrade}/${selectedQuarter}/${selectedMonth}`);
        if (response.ok) {
          const data = await response.json();
          setWeeks(data.weeks || {});
          setHasContent(Object.keys(data.weeks || {}).length > 0);
        } else {
          setWeeks({});
          setHasContent(false);
        }
      } catch (error) {
        console.error("Error fetching content:", error);
        setWeeks({});
        setHasContent(false);
      } finally {
        setIsLoading(false);
      }
    }
    fetchContent();
  }, [selectedTrade, selectedQuarter, selectedMonth]);

  async function handleGenerateContent() {
    setIsGenerating(true);
    try {
      const response = await fetch(`/api/generate/${selectedTrade}/${selectedQuarter}/${selectedMonth}`, {
        method: "POST",
      });
      const data = await response.json();
      
      if (data.generated) {
        // Refresh content
        const postsResponse = await fetch(`/api/posts/${selectedTrade}/${selectedQuarter}/${selectedMonth}`);
        if (postsResponse.ok) {
          const postsData = await postsResponse.json();
          setWeeks(postsData.weeks || {});
          setHasContent(true);
        }
      } else {
        // Content already exists, just refresh
        const postsResponse = await fetch(`/api/posts/${selectedTrade}/${selectedQuarter}/${selectedMonth}`);
        if (postsResponse.ok) {
          const postsData = await postsResponse.json();
          setWeeks(postsData.weeks || {});
          setHasContent(true);
        }
      }
    } catch (error) {
      console.error("Error generating content:", error);
    } finally {
      setIsGenerating(false);
    }
  }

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

            <div className="w-full h-px bg-border" />

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Step 3</span>
                <h3 className="text-lg font-heading font-semibold text-foreground">Select Month</h3>
              </div>
              <MonthSelector quarter={selectedQuarter} selected={selectedMonth} onSelect={setSelectedMonth} />
            </div>

            {!hasContent && (
              <>
                <div className="w-full h-px bg-border" />
                <div className="flex flex-col items-center pt-4 gap-3">
                  <Button 
                    size="lg" 
                    onClick={handleGenerateContent}
                    disabled={isGenerating}
                    data-testid="button-generate-content"
                    className="bg-primary hover:bg-primary/90 text-white font-bold tracking-wide px-8"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Generating Content with AI...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Generate Content for {selectedMonth}
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-muted-foreground">Powered by ContractorMax</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 pb-24">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-muted-foreground font-heading tracking-wide">Loading Content...</p>
            </motion.div>
          ) : hasContent ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              {/* Month Header */}
              <div className="grid grid-cols-1 gap-8">
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-10 w-2 bg-primary rounded-full" />
                  <h2 className="text-3xl font-heading font-bold text-foreground">
                    {selectedMonth} {selectedQuarter} - {selectedTrade.toUpperCase()} Content
                  </h2>
                </div>
                
                <Card className="bg-accent text-accent-foreground overflow-hidden relative border-none shadow-xl">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Sparkles className="w-32 h-32" />
                  </div>
                  <CardHeader className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs font-bold tracking-wider uppercase border border-white/20">
                        {selectedTrade} • {selectedQuarter} • {selectedMonth}
                      </span>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-heading text-white">
                      4 Weeks of Social Media Content
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-lg text-white/90 font-light leading-relaxed">
                      Ready-to-post content for Facebook, Instagram, TikTok, YouTube, and X (Twitter)
                    </p>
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
                <Tabs defaultValue="1" className="w-full">
                  <TabsList className="grid w-full gap-2 grid-cols-2 md:grid-cols-4 mb-8">
                    {Object.keys(weeks).sort((a, b) => parseInt(a) - parseInt(b)).map((weekNum) => (
                      <TabsTrigger key={`week-${weekNum}`} value={weekNum} className="text-xs md:text-sm" data-testid={`tab-week-${weekNum}`}>
                        Week {weekNum}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {Object.entries(weeks).map(([weekNum, posts]) => (
                    <TabsContent key={`week-${weekNum}`} value={weekNum} className="space-y-6">
                      <div className="bg-muted/30 p-4 rounded-lg border border-border mb-6">
                        <p className="text-sm text-muted-foreground font-medium" data-testid={`text-week-${weekNum}-info`}>
                          Week {weekNum} Features <strong>{posts.length}</strong> social media posts across all major platforms
                        </p>
                      </div>

                      {/* Platform Grid for this week */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map((post, idx) => (
                          <motion.div
                            key={`${weekNum}-${post.platform}-${idx}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <Card 
                              className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-muted hover:border-l-primary group overflow-hidden"
                              data-testid={`card-post-${post.platform}-week${weekNum}`}
                            >
                              {/* Platform Header */}
                              <div className={`${platformColors[post.platform]} text-white px-4 py-3 flex items-center gap-2`}>
                                {platformIcons[post.platform]}
                                <span className="font-bold text-sm">{platformLabels[post.platform]}</span>
                              </div>

                              <CardHeader className="pb-3">
                                <CardTitle 
                                  className="text-lg font-heading text-foreground group-hover:text-primary transition-colors"
                                  data-testid={`text-post-title-${post.platform}-week${weekNum}`}
                                >
                                  {post.title}
                                </CardTitle>
                                <div className="text-xs text-muted-foreground font-medium mt-2" data-testid={`text-post-time-${post.platform}-week${weekNum}`}>
                                  Best posted: {post.bestTime}
                                </div>
                              </CardHeader>

                              <CardContent className="flex-1 flex flex-col gap-4">
                                {/* Post Content */}
                                <div 
                                  className="bg-muted/40 p-3 rounded border border-border text-sm leading-relaxed whitespace-pre-wrap"
                                  data-testid={`text-post-content-${post.platform}-week${weekNum}`}
                                >
                                  {post.content}
                                </div>

                                {/* Hashtags */}
                                <div>
                                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Suggested Hashtags:</p>
                                  <div className="flex flex-wrap gap-2" data-testid={`text-post-hashtags-${post.platform}-week${weekNum}`}>
                                    {post.hashtags.map((tag, tagIdx) => (
                                      <span key={`${tag}-${tagIdx}`} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full border border-primary/20 font-medium">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {/* Image/Video Prompt */}
                                {post.imagePrompt && (
                                  <div className="mt-auto pt-4 border-t border-border">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Visual Idea:</p>
                                    <div className="bg-accent/5 p-3 rounded text-xs text-muted-foreground italic border border-accent/20" data-testid={`text-post-image-${post.platform}-week${weekNum}`}>
                                      📷 {post.imagePrompt}
                                    </div>
                                  </div>
                                )}

                                {post.videoPrompt && (
                                  <div className="mt-auto pt-4 border-t border-border">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Video Idea:</p>
                                    <div className="bg-accent/5 p-3 rounded text-xs text-muted-foreground italic border border-accent/20" data-testid={`text-post-video-${post.platform}-week${weekNum}`}>
                                      🎬 {post.videoPrompt}
                                    </div>
                                  </div>
                                )}

                                {/* Copy Button */}
                                <div className="mt-4 pt-4 border-t border-border">
                                  <CopyButton post={post} weekNum={weekNum} />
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
                      <div className="text-3xl font-heading font-bold text-primary" data-testid="stat-weeks-count">{Object.keys(weeks).length}</div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Weeks Planned</p>
                    </div>
                    <div>
                      <div className="text-3xl font-heading font-bold text-accent" data-testid="stat-posts-count">
                        {Object.values(weeks).reduce((sum, posts) => sum + posts.length, 0)}
                      </div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Total Posts</p>
                    </div>
                    <div>
                      <div className="text-3xl font-heading font-bold text-secondary" data-testid="stat-month-name">1</div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Month</p>
                    </div>
                    <div>
                      <div className="text-3xl font-heading font-bold text-primary" data-testid="stat-platforms-count">8</div>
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
