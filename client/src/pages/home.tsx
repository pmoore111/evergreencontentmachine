import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { TradeSelector, Trade } from "@/components/ui/trade-selector";
import { QuarterSelector, Quarter } from "@/components/ui/quarter-selector";
import { getContent, ContentData } from "@/lib/content-generator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Share2, Copy, Sparkles, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_industrial_blueprint_background.png";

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
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-4xl">
                      {content.campaignDescription}
                    </p>
                    <div className="mt-8 flex gap-4">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold tracking-wide border-none">
                        <Download className="mr-2 h-4 w-4" /> Download Strategy PDF
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Social Media Grid */}
              <div>
                <div className="flex items-center gap-4 mb-8">
                   <div className="h-10 w-2 bg-secondary rounded-full" />
                   <h2 className="text-3xl font-heading font-bold text-foreground">Social Media Content</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {content.posts.map((post, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-muted hover:border-t-primary group">
                        <CardHeader>
                          <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Post Idea #{index + 1}</div>
                          <CardTitle className="text-xl font-heading text-foreground group-hover:text-primary transition-colors">
                            {post.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col gap-4">
                          <p className="text-muted-foreground leading-relaxed">
                            {post.description}
                          </p>
                          
                          <div className="mt-auto pt-4 border-t border-border">
                            <div className="bg-muted/50 p-3 rounded text-xs text-muted-foreground italic flex gap-2">
                              <span className="font-bold not-italic">Visual:</span>
                              {post.imagePrompt}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm" className="flex-1 hover:border-primary hover:text-primary">
                              <Copy className="mr-2 h-3 w-3" /> Copy Text
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 hover:border-primary hover:text-primary">
                              <Share2 className="mr-2 h-3 w-3" /> Schedule
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
