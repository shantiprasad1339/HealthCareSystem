import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Heart, Brain, Smile, Sparkles, Activity, Shield, Zap, Leaf } from "lucide-react";

const branches = [
  { label: "Physical Health", icon: Activity, color: "bg-blue-500", textColor: "text-blue-500", delay: 0.3 },
  { label: "Mental Health", icon: Brain, color: "bg-secondary", textColor: "text-secondary", delay: 0.5 },
  { label: "Emotional Health", icon: Heart, color: "bg-primary", textColor: "text-primary", delay: 0.7 },
  { label: "Spiritual Health", icon: Sparkles, color: "bg-accent", textColor: "text-accent", delay: 0.9 },
];

const pillars = [
  { emoji: "💪", label: "PHYSICAL", color: "text-blue-500" },
  { emoji: "🧠", label: "MENTAL", color: "text-secondary" },
  { emoji: "💖", label: "EMOTIONAL", color: "text-primary" },
  { emoji: "🌿", label: "SPIRITUAL", color: "text-accent" },
];

const LifestyleDisordersSection = () => (
  <section className="py-24 bg-background overflow-hidden">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-6">
        <motion.h2
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Reverse <span className="text-gradient-warm">Lifestyle Disorders</span>
        </motion.h2>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto text-lg">
          We aim to address the <strong className="text-foreground">Root Causes</strong> of health problems aggravated by{" "}
          <span className="underline decoration-primary decoration-2 underline-offset-4">Chronic Stress</span>{" "}
          that has ongoing <strong className="text-foreground">harmful effects</strong> on your{" "}
          <strong className="text-foreground">body, mind and spirit.</strong>
        </p>
      </AnimatedSection>

      {/* Mind Map Diagram */}
      <div className="relative max-w-4xl mx-auto mt-16 mb-20">
        {/* Live Better Badge */}
        <AnimatedSection delay={0.1}>
          <motion.div
            className="absolute -top-4 -left-2 md:left-8 z-10"
            whileHover={{ rotate: -5, scale: 1.1 }}
          >
            <div className="bg-destructive text-white font-heading font-bold text-xs px-4 py-2 rotate-[-15deg] shadow-lg">
              LIVE BETTER
            </div>
          </motion.div>
        </AnimatedSection>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
          {/* Root Cause */}
          <AnimatedSection delay={0.2} className="flex-shrink-0">
            <motion.div
              className="relative w-40 h-40 rounded-full border-4 border-accent/40 bg-accent/5 flex flex-col items-center justify-center text-center p-4"
              whileHover={{ scale: 1.08, borderColor: "hsl(174 60% 42%)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Shield className="w-6 h-6 text-accent mb-1" />
              <span className="font-heading font-bold text-sm text-foreground">ROOT CAUSE</span>
              <span className="text-[10px] text-muted-foreground mt-1 leading-tight">
                Genetics • Environment • Cell Damage
              </span>
            </motion.div>
          </AnimatedSection>

          {/* Connecting Line */}
          <motion.div
            className="hidden md:block w-12 h-0.5 bg-gradient-to-r from-accent to-muted-foreground/30"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />

          {/* Central Circle */}
          <AnimatedSection delay={0.3} className="flex-shrink-0">
            <motion.div
              className="relative w-48 h-48 rounded-full border-4 border-muted bg-card shadow-xl flex flex-col items-center justify-center text-center p-4"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px hsl(28 95% 52% / 0.2)" }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <span className="font-display text-lg font-bold text-foreground">CHRONIC</span>
              <span className="font-display text-2xl font-bold text-gradient-warm">STRESS</span>
              <span className="text-[9px] text-muted-foreground mt-1 leading-tight uppercase tracking-wider">
                Causes Hormonal, Immunological & Brain Problems
              </span>
            </motion.div>
          </AnimatedSection>

          {/* Branches */}
          <div className="flex flex-col gap-3 md:ml-4">
            {branches.map((b, i) => (
              <motion.div
                key={b.label}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: b.delay, type: "spring" }}
              >
                <motion.div
                  className="hidden md:block w-8 h-0.5"
                  style={{ background: `linear-gradient(to right, transparent, currentColor)` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.4, delay: b.delay }}
                />
                <motion.div
                  className={`flex items-center gap-2 ${b.color} text-white px-5 py-2.5 rounded-lg shadow-md font-heading font-semibold text-sm cursor-pointer`}
                  whileHover={{ scale: 1.1, x: 8 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <b.icon className="w-4 h-4" />
                  {b.label}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Pillars Banner */}
      <AnimatedSection delay={0.2}>
        <motion.div
          className="bg-foreground rounded-2xl p-8 text-center max-w-4xl mx-auto"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                className="flex items-center gap-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2 + i * 0.15 }}
              >
                <span className="text-xl">{p.emoji}</span>
                <span className={`font-heading font-bold text-sm md:text-base text-primary-foreground`}>
                  {p.label}
                </span>
                {i < pillars.length - 1 && (
                  <span className="text-primary font-bold text-lg ml-2">+</span>
                )}
              </motion.div>
            ))}
          </div>
          <p className="text-primary-foreground/80 font-body text-sm md:text-base max-w-xl mx-auto">
            True well-being & happiness comes from nurturing every aspect of yourself.
            <br />
            <span className="italic">When one thrives, they all thrive!</span>
          </p>
          <motion.a
            href="#services"
            className="inline-block mt-5 px-6 py-2.5 rounded-full gradient-warm text-white font-heading font-semibold text-sm"
            whileHover={{ scale: 1.08, boxShadow: "0 0 25px hsl(28 95% 52% / 0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </AnimatedSection>
    </div>
  </section>
);

export default LifestyleDisordersSection;
