import { useState } from "react";
import { articles, categories, featuredArticles } from "@/data/articles";
import ArticleCard from "./ArticleCard";
import { Button } from "@/components/ui/button";

const ArticlesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredArticles = selectedCategory === "All" 
    ? articles.filter(a => !a.featured)
    : articles.filter(a => a.category === selectedCategory && !a.featured);

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  return (
    <section id="articles" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-electric font-semibold text-sm tracking-wider uppercase mb-4 block">
            Knowledge Hub
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Latest <span className="text-gradient">EV Insights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Deep-dive into the world of electric vehicle batteries with our expertly crafted articles and analysis.
          </p>
        </div>

        {/* Featured Articles */}
        <div className="mb-16 space-y-8">
          <h3 className="font-display text-2xl font-bold text-foreground flex items-center gap-3">
            <span className="w-8 h-1 bg-electric rounded-full" />
            Featured Stories
          </h3>
          <div className="space-y-8">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} featured />
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          <Button
            variant={selectedCategory === "All" ? "electric" : "glass"}
            size="sm"
            onClick={() => setSelectedCategory("All")}
          >
            All Articles
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "electric" : "glass"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedArticles.map((article, index) => (
            <div
              key={article.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ArticleCard article={article} />
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < filteredArticles.length && (
          <div className="text-center mt-12">
            <Button
              variant="glass"
              size="lg"
              onClick={() => setVisibleCount((prev) => prev + 6)}
            >
              Load More Articles
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ArticlesSection;
