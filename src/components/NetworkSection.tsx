import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Flame, Leaf, Heart, Star, Zap } from "lucide-react";

const partners = [
  { name: "Urzano Wellness", icon: Flame, color: "text-primary", bg: "bg-primary/10" },
  { name: "WakeUp Life", icon: Zap, color: "text-accent", bg: "bg-accent/10" },
  { name: "Health Upcoming Mobile", icon: Heart, color: "text-destructive", bg: "bg-destructive/10" },
  { name: "HealthAshtam", icon: Leaf, color: "text-secondary", bg: "bg-secondary/10" },
  { name: "WellPro One", icon: Star, color: "text-amber-500", bg: "bg-amber-500/10" },
];

const NetworkSection = () => (
  <section className="py-20 bg-muted/30">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-12">
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">
          Our Trusted Partners
        </p>
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-foreground"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Our <span className="text-gradient-warm">Network</span>
        </motion.h2>
        <div className="flex items-center justify-center gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.1 * i, type: "spring" }}
            >
              {i === 2 ? (
                <Star className="w-5 h-5 text-primary fill-primary" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-primary/40 inline-block" />
              )}
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <div className="flex flex-wrap items-center justify-center gap-5 max-w-4xl mx-auto">
        {partners.map((p, i) => (
          <AnimatedSection key={p.name} delay={i * 0.1}>
            <motion.div
              className={`flex items-center gap-3 px-6 py-4 rounded-xl border border-border bg-card shadow-sm cursor-pointer`}
              whileHover={{ y: -6, scale: 1.05, boxShadow: "0 15px 30px -10px hsl(var(--primary) / 0.15)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <motion.div
                className={`w-10 h-10 rounded-full ${p.bg} flex items-center justify-center`}
                whileHover={{ rotate: 15 }}
              >
                <p.icon className={`w-5 h-5 ${p.color}`} />
              </motion.div>
              <span className="font-heading font-semibold text-sm text-foreground">{p.name}</span>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default NetworkSection;
