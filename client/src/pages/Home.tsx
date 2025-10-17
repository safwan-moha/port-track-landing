import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ConnectSection from "@/components/ConnectSection";
import TestimonialPhotos from "@/components/TestimonialPhotos";
import StatsSection from "@/components/StatsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SecondHeroSection from "@/components/SecondHeroSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section id="home">
        <HeroSection />
      </section>
      <section id="features">
        <ConnectSection />
        <TestimonialPhotos />
        <StatsSection />
      </section>
      <section id="pricing">
        <PricingSection />
      </section>
      <section id="faq">
        <FAQSection />
        <TestimonialsSection />
      </section>
      <section id="about">
        <SecondHeroSection />
      </section>
      <section id="blog">
        <BlogSection />
      </section>
      <Footer />
    </div>
  );
}