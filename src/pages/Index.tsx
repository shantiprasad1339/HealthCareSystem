import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import LifestyleDisordersSection from "@/components/LifestyleDisordersSection";
import CategoriesSection from "@/components/CategoriesSection";
import ProgramsSection from "@/components/ProgramsSection";
import BlogSection from "@/components/BlogSection";
import FounderSection from "@/components/FounderSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NetworkSection from "@/components/NetworkSection";
import FeedbackSection from "@/components/FeedbackSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <StatsSection />
    <ServicesSection />
    <LifestyleDisordersSection />
    <CategoriesSection />
    <ProgramsSection />
    <BlogSection />
    <FounderSection />
    <TestimonialsSection />
    <NetworkSection />
    <FeedbackSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
