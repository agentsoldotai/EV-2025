import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ArticlesSection from "@/components/ArticlesSection";
import EVNewsSection from "@/components/EVNewsSection";
import WeeklyTopUpdates from "@/components/WeeklyTopUpdates";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <EVNewsSection />
        <WeeklyTopUpdates />
        <ArticlesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
