import { Link } from "react-router-dom";
import { Zap, Twitter, Linkedin, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-16 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Zap className="w-8 h-8 text-electric" />
              <span className="font-display text-xl font-bold text-gradient">
                EVBatteries
              </span>
              <span className="font-display text-lg text-electric">.ai</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6">
              Your premier destination for EV battery technology insights, news, and analysis.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-electric transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-electric transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-electric transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-electric transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#articles" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Articles
                </a>
              </li>
              <li>
                <a href="#features" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Features
                </a>
              </li>
              <li>
                <a href="#technology" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Technology
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-6">Categories</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Battery Technology
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Charging Solutions
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Industry News
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-6">Stay Updated</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Get the latest EV battery news delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-electric text-sm"
              />
              <button className="px-4 py-2 rounded-lg bg-electric text-primary-foreground font-semibold text-sm hover:glow transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 EVBatteries.ai. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-electric transition-colors text-sm">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
