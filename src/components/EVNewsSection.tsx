import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Newspaper, Clock, RefreshCw, Zap, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  image_url: string | null;
  created_at: string;
}

const EVNewsSection = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchNews = async () => {
    const { data, error } = await supabase
      .from("ev_news")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) {
      console.error("Error fetching news:", error);
    } else {
      setNews(data || []);
    }
    setIsLoading(false);
  };

  const generateNews = async () => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-ev-news");
      
      if (error) throw error;
      
      toast({
        title: "News Updated",
        description: data.message,
      });
      
      await fetchNews();
    } catch (error) {
      console.error("Error generating news:", error);
      toast({
        title: "Generation Failed",
        description: "Could not generate new articles",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    fetchNews();

    const channel = supabase
      .channel("ev_news_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "ev_news" },
        () => {
          fetchNews();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (isLoading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-[hsl(var(--tesla-red)/0.2)] border-t-[hsl(var(--tesla-red))] rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--tesla-red)/0.02)] to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-r from-[hsl(var(--tesla-red))] to-[hsl(0,100%,60%)] glow-red-sm">
                <Newspaper className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium text-[hsl(var(--tesla-red))] uppercase tracking-wider">
                AI-Generated • Live
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Real-Time <span className="text-gradient-red">EV News</span>
            </h2>
            <p className="text-muted-foreground mt-2">
              10 fresh articles daily • Auto-refreshes weekly • Swipe to explore
            </p>
          </div>
          
          <button
            onClick={generateNews}
            disabled={isGenerating}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[hsl(var(--tesla-red))] to-[hsl(0,100%,60%)] text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 glow-red-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
            {isGenerating ? "Generating..." : "Generate News"}
          </button>
        </div>

        {news.length === 0 ? (
          <div className="text-center py-16">
            <Zap className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No News Yet</h3>
            <p className="text-muted-foreground mb-6">Click "Generate News" to create AI-powered articles</p>
          </div>
        ) : (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {news.map((article, index) => (
                <CarouselItem key={article.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <article
                    className="group relative glass rounded-2xl overflow-hidden border border-[hsl(var(--tesla-red)/0.1)] hover:border-[hsl(var(--tesla-red)/0.3)] transition-all duration-300 h-full animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {article.image_url && (
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={article.image_url}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[hsl(var(--tesla-red))] text-white text-xs font-medium">
                          <TrendingUp className="w-3 h-3" />
                          Live
                        </div>
                        <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs font-medium text-foreground">
                          {article.category}
                        </div>
                      </div>
                    )}
                    
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Clock className="w-3 h-3" />
                        {formatDistanceToNow(new Date(article.created_at), { addSuffix: true })}
                      </div>
                      
                      <h3 className="text-lg font-display font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-[hsl(var(--tesla-red))] transition-colors">
                        {article.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {article.summary}
                      </p>
                      
                      {expandedId === article.id ? (
                        <div className="animate-fade-in">
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-4 max-h-60 overflow-y-auto">
                            {article.content}
                          </p>
                          <button
                            onClick={() => setExpandedId(null)}
                            className="text-sm font-medium text-[hsl(var(--tesla-red))] hover:underline"
                          >
                            Show less
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setExpandedId(article.id)}
                          className="text-sm font-medium text-[hsl(var(--tesla-red))] hover:underline"
                        >
                          Read full article →
                        </button>
                      )}
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-center gap-4 mt-8">
              <CarouselPrevious className="relative inset-0 translate-x-0 translate-y-0 border-[hsl(var(--tesla-red)/0.3)] hover:bg-[hsl(var(--tesla-red)/0.1)] hover:border-[hsl(var(--tesla-red))]" />
              <div className="flex gap-2">
                {news.slice(0, 5).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-[hsl(var(--tesla-red)/0.3)]"
                  />
                ))}
              </div>
              <CarouselNext className="relative inset-0 translate-x-0 translate-y-0 border-[hsl(var(--tesla-red)/0.3)] hover:bg-[hsl(var(--tesla-red)/0.1)] hover:border-[hsl(var(--tesla-red))]" />
            </div>
          </Carousel>
        )}
      </div>
    </section>
  );
};

export default EVNewsSection;
