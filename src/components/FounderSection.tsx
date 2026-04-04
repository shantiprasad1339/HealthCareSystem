import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import founderImg from "@/assets/founder.jpg";

const FounderSection = () => (
  <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
    <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl" />

    <div className="container mx-auto px-6 relative">
      <AnimatedSection className="text-center mb-16">
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">Our Story</p>
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-foreground"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          About <span className="text-gradient-warm">ĀnandBodh</span>
        </motion.h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <AnimatedSection>
          <motion.div
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border-4 border-primary/20"
          >
            <img
              src={founderImg}
              alt="ĀnandBodh Founder"
              loading="lazy"
              className="w-full h-auto object-cover"
              width={640}
              height={800}
            />
          </motion.div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <motion.h3
            className="font-display text-2xl font-bold text-foreground mb-1 cursor-pointer transition-colors hover:text-primary"
            whileHover={{ x: 5 }}
          >
            ĀnandBodh
          </motion.h3>
          <p className="text-primary font-heading font-semibold text-sm mb-4">The Happy Life</p>
          <div className="space-y-4 text-muted-foreground font-body text-sm leading-relaxed">
            <p>
              ĀnandBodh is the <strong className="text-foreground">first integrated ecosystem on health solutions & wellbeing</strong>.
              We use evidence-based tools to help individuals reverse lifestyle disorders and reclaim vibrant health.
            </p>
            <p>
              Our foundation brings together <strong className="text-foreground">Ayurveda, therapeutic yoga, naturopathy, 
              nutrition science</strong>, and mindfulness—all backed by modern research and delivered through expert coaching.
            </p>
            <p>
              From <strong className="text-foreground">heart health to gut healing</strong>, from 
              <strong className="text-foreground"> stress management to anti-aging</strong>—we address the root cause,
              not just the symptoms. Our mission: increase your healthspan with your lifespan.
            </p>
          </div>
          <div className="flex gap-3 mt-6">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.08, boxShadow: "0 0 25px hsl(28 95% 52% / 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full gradient-warm text-white text-sm font-heading font-semibold transition-all"
            >
              Join Community
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full border-2 border-primary text-primary text-sm font-heading font-semibold hover:bg-primary hover:text-white transition-all"
            >
              Our Services
            </motion.a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default FounderSection;
