import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import ctaBg from "@/assets/cta-bg.jpg";

const CTASection = () => (
  <section id="contact" className="relative py-32 overflow-hidden">
    <div className="absolute inset-0">
      <img src={ctaBg} alt="Vibrant sunset over ocean" loading="lazy" className="w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
    </div>

    <div className="relative container mx-auto px-6 text-center">
      <AnimatedSection>
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-4">
          Begin Your Transformation
        </p>
        <motion.h2
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Ready to Reclaim
          <br />
          Your <span className="text-gradient-warm">Health</span>?
        </motion.h2>
        <p className="text-white/70 font-body mb-8 max-w-lg mx-auto text-lg">
          Join thousands who have reversed lifestyle disorders and discovered the path to lasting vitality.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.08, boxShadow: "0 0 35px hsl(28 95% 52% / 0.5)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="px-8 py-4 rounded-full gradient-warm text-white font-heading font-semibold text-sm transition-all"
          >
            Join ĀnandBodh Community ✨
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="px-8 py-4 rounded-full border-2 border-white/40 text-white font-heading font-medium text-sm hover:border-white/60 transition-all"
          >
            Explore Programs
          </motion.a>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default CTASection;
