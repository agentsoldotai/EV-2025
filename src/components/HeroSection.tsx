import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Battery, Zap, TrendingUp } from "lucide-react";
import EVSearchBar from "./EVSearchBar";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-green/5 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
            <span className="text-sm text-foreground/80">The Future of Electric Power</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
            <span className="text-foreground">Power The</span>
            <br />
            <span className="text-gradient">Electric Revolution</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Discover cutting-edge EV battery technology, in-depth articles, and the latest innovations shaping the future of sustainable transportation.
          </p>

          {/* EV AI Search Bar */}
          <div className="mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <EVSearchBar />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/auth?mode=signup">
              <Button variant="hero" size="xl" className="group">
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#articles">
              <Button variant="glass" size="xl">
                Explore Articles
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="glass rounded-2xl p-6 group hover:glow transition-all duration-500">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Battery className="w-8 h-8 text-electric" />
                <span className="font-display text-4xl font-bold text-gradient">500+</span>
              </div>
              <p className="text-muted-foreground">Battery Technologies Covered</p>
            </div>
            <div className="glass rounded-2xl p-6 group hover:glow transition-all duration-500">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Zap className="w-8 h-8 text-neon-green" />
                <span className="font-display text-4xl font-bold text-gradient">24/7</span>
              </div>
              <p className="text-muted-foreground">Latest EV Updates</p>
            </div>
            <div className="glass rounded-2xl p-6 group hover:glow transition-all duration-500">
              <div className="flex items-center justify-center gap-3 mb-3">
                <TrendingUp className="w-8 h-8 text-neon-purple" />
                <span className="font-display text-4xl font-bold text-gradient">50K+</span>
              </div>
              <p className="text-muted-foreground">Monthly Readers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
