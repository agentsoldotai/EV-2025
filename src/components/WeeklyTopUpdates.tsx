import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, Clock, Flame, ChevronLeft, ChevronRight } from "lucide-react";
import { formatDistanceToNow, format, startOfWeek, endOfWeek } from "date-fns";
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

const WeeklyTopUpdates = () => {
  const [weeklyNews, setWeeklyNews] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const fetchWeeklyNews = async () => {
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
    const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });

    const { data, error } = await supabase
      .from("ev_news")
      .select("*")
      .gte("created_at", weekStart.toISOString())
      .lte("created_at", weekEnd.toISOString())
      .order("created_at", { ascending: false })
      .limit(15);

    if (error) {
      console.error("Error fetching weekly news:", error);
    } else {
      setWeeklyNews(data || []);
    }
    setIsLoading(false);
    setLastRefresh(new Date());
  };

  useEffect(() => {
    fetchWeeklyNews();

    // Auto-refresh every 24 hours
    const refreshInterval = setInterval(() => {
      fetchWeeklyNews();
    }, 24 * 60 * 60 * 1000);

    // Also refresh every minute to check for new articles
    const checkInterval = setInterval(() => {
      fetchWeeklyNews();
    }, 60 * 1000);

    const channel = supabase
      .channel("weekly_news_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "ev_news" },
        () => {
          fetchWeeklyNews();
        }
      )
      .subscribe();

    return () => {
      clearInterval(refreshInterval);
      clearInterval(checkInterval);
      supabase.removeChannel(channel);
    };
  }, []);

  if (isLoading) {
    return (
      <section className="py-20 bg-gradient-to-b from-background to-[hsl(var(--tesla-red)/0.03)]">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-[hsl(var(--tesla-red)/0.2)] border-t-[hsl(var(--tesla-red))] rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  if (weeklyNews.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-gradient-to-b from-background to-[hsl(var(--tesla-red)/0.03)] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[hsl(var(--tesla-red)/0.05)] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[hsl(var(--electric-cyan)/0.05)] rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-[hsl(var(--tesla-red))] glow-red-sm">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium text-orange-500 uppercase tracking-wider">
                Weekly Digest
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Top Updates <span className="text-gradient-red">This Week</span>
            </h2>
            <p className="text-muted-foreground mt-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {format(startOfWeek(new Date(), { weekStartsOn: 1 }), "MMM d")} - {format(endOfWeek(new Date(), { weekStartsOn: 1 }), "MMM d, yyyy")}
              <span className="mx-2">•</span>
              Auto-refreshes daily
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            Last updated: {formatDistanceToNow(lastRefresh, { addSuffix: true })}
          </div>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {weeklyNews.map((article, index) => (
              <CarouselItem key={article.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                <article
                  className="group relative h-80 rounded-2xl overflow-hidden border border-[hsl(var(--tesla-red)/0.1)] hover:border-[hsl(var(--tesla-red)/0.3)] transition-all duration-300 animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {article.image_url && (
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                  
                  {/* Rank badge */}
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-gradient-to-r from-[hsl(var(--tesla-red))] to-orange-500 flex items-center justify-center text-white font-bold text-sm glow-red-sm">
                    {index + 1}
                  </div>
                  
                  {/* Category */}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs font-medium text-foreground">
                    {article.category}
                  </div>
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(article.created_at), { addSuffix: true })}
                    </div>
                    
                    <h3 className="text-sm font-display font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-[hsl(var(--tesla-red))] transition-colors">
                      {article.title}
                    </h3>
                    
                    <p className="text-xs text-muted-foreground line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {article.summary}
                    </p>
                  </div>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--tesla-red)/0.2)] to-transparent" />
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <CarouselPrevious className="relative inset-0 translate-x-0 translate-y-0 border-orange-500/30 hover:bg-orange-500/10 hover:border-orange-500" />
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-muted-foreground">
                {weeklyNews.length} updates this week
              </span>
            </div>
            <CarouselNext className="relative inset-0 translate-x-0 translate-y-0 border-orange-500/30 hover:bg-orange-500/10 hover:border-orange-500" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default WeeklyTopUpdates;
