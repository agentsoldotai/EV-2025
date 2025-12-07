import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Zap className="w-10 h-10 text-electric animate-electric" />
            <div className="absolute inset-0 blur-xl bg-electric/30 animate-pulse" />
          </div>
          <span className="font-display text-2xl font-bold text-gradient">
            EVBatteries
          </span>
          <span className="font-display text-xl text-electric">.ai</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-foreground/80 hover:text-electric transition-colors font-medium">
            Features
          </a>
          <a href="#articles" className="text-foreground/80 hover:text-electric transition-colors font-medium">
            Articles
          </a>
          <a href="#technology" className="text-foreground/80 hover:text-electric transition-colors font-medium">
            Technology
          </a>
          <a href="#about" className="text-foreground/80 hover:text-electric transition-colors font-medium">
            About
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/auth">
            <Button variant="glass">Sign In</Button>
          </Link>
          <Link to="/auth?mode=signup">
            <Button variant="electric">Get Started</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass mt-4 mx-4 rounded-xl p-6 animate-slide-up">
          <nav className="flex flex-col gap-4">
            <a href="#features" className="text-foreground/80 hover:text-electric transition-colors font-medium py-2">
              Features
            </a>
            <a href="#articles" className="text-foreground/80 hover:text-electric transition-colors font-medium py-2">
              Articles
            </a>
            <a href="#technology" className="text-foreground/80 hover:text-electric transition-colors font-medium py-2">
              Technology
            </a>
            <a href="#about" className="text-foreground/80 hover:text-electric transition-colors font-medium py-2">
              About
            </a>
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <Link to="/auth">
                <Button variant="glass" className="w-full">Sign In</Button>
              </Link>
              <Link to="/auth?mode=signup">
                <Button variant="electric" className="w-full">Get Started</Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
