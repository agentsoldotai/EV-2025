import { useParams, useNavigate } from "react-router-dom";
import { articles } from "@/data/articles";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Article = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Article Not Found</h1>
          <Button onClick={() => navigate("/")} variant="electric">
            Go Back Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="container mx-auto">
            <Button
              variant="glass"
              size="sm"
              onClick={() => navigate("/")}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Button>
            <span className="px-4 py-2 rounded-full bg-electric/20 text-electric text-sm font-semibold inline-block mb-4">
              {article.category}
            </span>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {article.date}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg prose-invert max-w-none">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="font-display text-2xl md:text-3xl font-bold text-foreground mt-12 mb-6">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="font-display text-xl md:text-2xl font-bold text-foreground mt-8 mb-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              return (
                <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="font-display text-2xl font-bold text-foreground mb-8">Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles
            .filter((a) => a.category === article.category && a.id !== article.id)
            .slice(0, 3)
            .map((related) => (
              <div
                key={related.id}
                onClick={() => navigate(`/article/${related.id}`)}
                className="group glass rounded-xl overflow-hidden cursor-pointer hover:glow transition-all"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground group-hover:text-electric transition-colors line-clamp-2">
                    {related.title}
                  </h3>
                </div>
              </div>
            ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Article;
