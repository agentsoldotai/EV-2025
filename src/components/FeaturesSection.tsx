import { Battery, Zap, Shield, TrendingUp, Globe, Cpu } from "lucide-react";

const features = [
  {
    icon: Battery,
    title: "Battery Technology",
    description: "In-depth coverage of lithium-ion, solid-state, and next-gen battery technologies.",
    color: "text-electric",
  },
  {
    icon: Zap,
    title: "Charging Innovation",
    description: "Latest developments in ultra-fast charging and wireless power transfer.",
    color: "text-neon-green",
  },
  {
    icon: Shield,
    title: "Safety Standards",
    description: "Expert analysis of battery safety protocols and thermal management.",
    color: "text-neon-purple",
  },
  {
    icon: TrendingUp,
    title: "Market Analysis",
    description: "Industry trends, market forecasts, and investment insights.",
    color: "text-electric",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "News and updates from EV markets worldwide.",
    color: "text-neon-green",
  },
  {
    icon: Cpu,
    title: "AI & BMS",
    description: "Smart battery management systems and AI-driven optimization.",
    color: "text-neon-purple",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-electric/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-neon-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-electric font-semibold text-sm tracking-wider uppercase mb-4 block">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Your EV Battery <span className="text-gradient">Intelligence Hub</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Stay ahead with comprehensive coverage of electric vehicle battery technology and industry developments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass rounded-2xl p-8 hover:glow transition-all duration-500 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-4 rounded-xl bg-white/5 ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
