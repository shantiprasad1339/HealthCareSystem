import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Heart, Brain, Leaf, Moon, Apple, Zap, Sparkles, Shield } from "lucide-react";

const categories = [
  { icon: Heart, label: "Heart Health", color: "bg-red-500/10 text-red-500 border-red-500/20" },
  { icon: Brain, label: "Mental Wellness", color: "bg-secondary/10 text-secondary border-secondary/20" },
  { icon: Leaf, label: "Ayurveda", color: "bg-accent/10 text-accent border-accent/20" },
  { icon: Moon, label: "Sleep Health", color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" },
  { icon: Apple, label: "Nutrition", color: "bg-green-500/10 text-green-500 border-green-500/20" },
  { icon: Zap, label: "Stress Relief", color: "bg-primary/10 text-primary border-primary/20" },
  { icon: Sparkles, label: "Anti-Aging", color: "bg-pink-500/10 text-pink-500 border-pink-500/20" },
  { icon: Shield, label: "Immunity", color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
];

const CategoriesSection = () => (
  <section className="py-20 bg-muted/30">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-12">
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">
          ✨ Discover a Space Where Health Meets Harmony ✨
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Health <span className="text-gradient-warm">Categories</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {categories.map((cat, i) => (
          <AnimatedSection key={cat.label} delay={i * 0.05}>
            <motion.div
              whileHover={{ y: -5, scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`flex flex-col items-center gap-3 p-5 rounded-2xl border ${cat.color} cursor-pointer transition-all hover:shadow-lg`}
            >
              <cat.icon className="w-7 h-7" />
              <span className="font-heading font-medium text-sm text-foreground">{cat.label}</span>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default CategoriesSection;
