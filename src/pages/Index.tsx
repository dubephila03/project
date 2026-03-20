import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServiceCards from "@/components/ServiceCards";
import AboutSection from "@/components/AboutSection";
import CareLevels from "@/components/CareLevels";
import StatsSection from "@/components/StatsSection";
import CaregiversSection from "@/components/CaregiversSection";
import ReviewsSection from "@/components/ReviewsSection";
import BlogSection from "@/components/BlogSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServiceCards />
      <AboutSection />
      <CareLevels />
      <StatsSection />
      <CaregiversSection />
      <ReviewsSection />
      <BlogSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
