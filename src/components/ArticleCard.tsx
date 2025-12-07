import { Article } from "@/data/articles";
import { Clock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

const ArticleCard = ({ article, featured = false }: ArticleCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/article/${article.id}`);
  };

  if (featured) {
    return (
      <article 
        onClick={handleClick}
        className="group relative overflow-hidden rounded-3xl glass hover:glow transition-all duration-500 cursor-pointer"
      >
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative h-64 md:h-full overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/80 md:bg-gradient-to-l" />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-electric/20 text-electric text-xs font-semibold">
                {article.category}
              </span>
              <span className="text-muted-foreground text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-electric transition-colors">
              {article.title}
            </h3>
            <p className="text-muted-foreground mb-6 line-clamp-3">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-2 text-electric font-semibold group-hover:gap-4 transition-all">
              Read Article
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article 
      onClick={handleClick}
      className="group glass rounded-2xl overflow-hidden hover:glow transition-all duration-500 cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-electric/20 backdrop-blur-md text-electric text-xs font-semibold">
          {article.category}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          {article.readTime}
          <span>•</span>
          <span>{article.date}</span>
        </div>
        <h3 className="font-display text-lg font-bold text-foreground mb-3 group-hover:text-electric transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-2 text-electric text-sm font-semibold group-hover:gap-4 transition-all">
          Read More
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
