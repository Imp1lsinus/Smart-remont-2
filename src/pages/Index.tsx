import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PackagesSection } from "@/components/PackagesSection";
import { VisualizerSection } from "@/components/VisualizerSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PackagesSection />
        <VisualizerSection />
      </main>
    </div>
  );
};

export default Index;
