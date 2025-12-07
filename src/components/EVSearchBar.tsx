import { useState, useEffect, useRef } from "react";
import { Search, Sparkles, X, Loader2, Zap, Battery, Car, Plug } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const EV_SUGGESTIONS = [
  "How do EV batteries work?",
  "Tesla Supercharger network coverage",
  "Solid-state battery technology",
  "EV charging time comparison",
  "Best electric cars 2024",
  "Battery degradation prevention",
  "Home charging installation cost",
  "EV range in cold weather",
  "Lithium-ion vs LFP batteries",
  "Vehicle-to-grid technology",
  "Fast charging impact on battery",
  "EV maintenance costs",
  "Electric truck comparison",
  "Charging infrastructure growth",
  "Battery recycling process",
];

interface FormattedSection {
  type: "heading" | "paragraph" | "list" | "highlight";
  content: string;
  items?: string[];
}

const EVSearchBar = () => {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [formattedAnswer, setFormattedAnswer] = useState<FormattedSection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (query.length >= 2) {
      const filtered = EV_SUGGESTIONS.filter(s =>
        s.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [query]);

  const formatResponse = (text: string): FormattedSection[] => {
    const sections: FormattedSection[] = [];
    const lines = text.split('\n').filter(line => line.trim());

    lines.forEach(line => {
      const trimmed = line.trim();
      
      // Detect headings (lines ending with : or starting with **)
      if (trimmed.endsWith(':') && trimmed.length < 80) {
        sections.push({ type: "heading", content: trimmed.replace(':', '') });
      }
      // Detect bullet points
      else if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*')) {
        const lastSection = sections[sections.length - 1];
        if (lastSection?.type === "list") {
          lastSection.items?.push(trimmed.replace(/^[•\-*]\s*/, ''));
        } else {
          sections.push({ 
            type: "list", 
            content: "", 
            items: [trimmed.replace(/^[•\-*]\s*/, '')] 
          });
        }
      }
      // Detect key facts (numbers, percentages, specs)
      else if (/\d+(\.\d+)?(%|kWh|km|miles|kW|MW|GWh)/i.test(trimmed)) {
        sections.push({ type: "highlight", content: trimmed });
      }
      // Regular paragraph
      else {
        sections.push({ type: "paragraph", content: trimmed });
      }
    });

    return sections;
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    
    if (!query.trim()) {
      toast({
        title: "Please enter a question",
        description: "Ask anything about EVs, batteries, or charging infrastructure.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setIsOpen(true);
    setAnswer("");
    setFormattedAnswer([]);

    try {
      const { data, error } = await supabase.functions.invoke("ev-assistant", {
        body: { query: query.trim() },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setAnswer(data.answer);
      setFormattedAnswer(formatResponse(data.answer));
    } catch (error) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
      setAnswer("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleClose = () => {
    setIsOpen(false);
    setAnswer("");
    setFormattedAnswer([]);
  };

  const getIconForSection = (index: number) => {
    const icons = [Zap, Battery, Car, Plug];
    const Icon = icons[index % icons.length];
    return <Icon className="w-4 h-4" />;
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSearch} className="relative">
        <div className="relative group">
          {/* Tesla red glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[hsl(var(--tesla-red))] via-[hsl(0,100%,65%)] to-[hsl(var(--tesla-red))] rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse" />
          <div className="relative flex items-center glass rounded-2xl border border-[hsl(var(--tesla-red)/0.3)] overflow-hidden bg-[hsl(var(--card))]">
            <div className="pl-5 pr-3">
              <Search className="w-5 h-5 text-[hsl(var(--tesla-red))]" />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.length >= 2 && suggestions.length > 0 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="Ask anything about EVs, batteries, charging..."
              className="flex-1 bg-transparent py-4 px-2 text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 bg-gradient-to-r from-[hsl(var(--tesla-red))] to-[hsl(0,100%,60%)] hover:from-[hsl(0,100%,55%)] hover:to-[hsl(0,100%,65%)] text-white font-semibold px-6 py-3 m-1.5 rounded-xl transition-all duration-300 disabled:opacity-50 glow-red-sm"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span className="hidden sm:inline">Ask AI</span>
                </>
              )}
            </button>
          </div>

          {/* Autocomplete suggestions */}
          {showSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-2 z-50 animate-fade-in">
              <div className="glass rounded-xl border border-[hsl(var(--tesla-red)/0.2)] overflow-hidden">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-4 py-3 text-left text-foreground hover:bg-[hsl(var(--tesla-red)/0.1)] transition-colors flex items-center gap-3 border-b border-border/50 last:border-0"
                  >
                    <Zap className="w-4 h-4 text-[hsl(var(--tesla-red))]" />
                    <span>{suggestion}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </form>

      {isOpen && (
        <div className="mt-6 animate-fade-in">
          <div className="relative">
            {/* Red glow for results */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[hsl(var(--tesla-red)/0.2)] via-[hsl(0,100%,70%)/0.15] to-[hsl(var(--tesla-red)/0.2)] rounded-2xl blur-lg" />
            <div className="relative glass rounded-2xl border border-[hsl(var(--tesla-red)/0.2)] p-6 bg-[hsl(var(--card))]">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-[hsl(var(--tesla-red))] to-[hsl(0,100%,60%)] glow-red-sm">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-display font-semibold text-foreground">EV AI Assistant</span>
                    <p className="text-xs text-muted-foreground">Powered by advanced AI</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-white/5 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {isLoading ? (
                <div className="flex flex-col items-center gap-4 py-8">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-[hsl(var(--tesla-red)/0.2)] border-t-[hsl(var(--tesla-red))] rounded-full animate-spin" />
                    <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-[hsl(var(--tesla-red))]" />
                  </div>
                  <span className="text-muted-foreground">Analyzing your question...</span>
                </div>
              ) : formattedAnswer.length > 0 ? (
                <div className="space-y-4">
                  {formattedAnswer.map((section, index) => (
                    <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                      {section.type === "heading" && (
                        <h3 className="flex items-center gap-2 text-lg font-display font-semibold text-gradient-red mb-2">
                          {getIconForSection(index)}
                          {section.content}
                        </h3>
                      )}
                      {section.type === "paragraph" && (
                        <p className="text-muted-foreground leading-relaxed">
                          {section.content}
                        </p>
                      )}
                      {section.type === "list" && section.items && (
                        <ul className="space-y-2 ml-4">
                          {section.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--tesla-red))] mt-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.type === "highlight" && (
                        <div className="p-3 rounded-lg bg-[hsl(var(--tesla-red)/0.1)] border border-[hsl(var(--tesla-red)/0.2)]">
                          <p className="text-foreground font-medium flex items-center gap-2">
                            <Battery className="w-4 h-4 text-[hsl(var(--tesla-red))]" />
                            {section.content}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EVSearchBar;
