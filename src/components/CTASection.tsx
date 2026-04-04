import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import ctaBg from "@/assets/cta-bg.jpg";

const CTASection = () => (
  <section id="contact" className="relative py-32 overflow-hidden">
    <div className="absolute inset-0">
      <img src={ctaBg} alt="Sunset over ocean" loading="lazy" className="w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/50" />
    </div>

    <div className="relative container mx-auto px-6 text-center">
      <AnimatedSection>
        <motion.h2
          className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4"
        >
          Ready to Transform
          <br />
          Your Life?
        </motion.h2>
        <p className="text-primary-foreground/80 font-body mb-8 max-w-lg mx-auto">
          Ready to transform your life? Join us on the path to reclaiming health and connecting with life.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#home"
            className="px-8 py-3 rounded-full border border-primary-foreground/50 text-primary-foreground font-medium text-sm hover:bg-primary-foreground/10 transition-colors"
          >
            Join Now
          </a>
          <a
            href="#services"
            className="px-8 py-3 rounded-full border border-primary-foreground/50 text-primary-foreground font-medium text-sm hover:bg-primary-foreground/10 transition-colors"
          >
            Learn More
          </a>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default CTASection;
