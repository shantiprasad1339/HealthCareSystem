import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import heartImg from "@/assets/heart-health.jpg";
import nutritionImg from "@/assets/nutrition.jpg";
import sleepImg from "@/assets/sleep.jpg";
import stressImg from "@/assets/stress-relief.jpg";

const articles = [
  { title: "Heartbeats of Life: Wellness Lessons from the ECG", categories: ["Heart Health", "Wellness", "Healing"], img: heartImg },
  { title: "NutriScience Insights: Where Food Meets Health", categories: ["Nutrition", "Gut Health", "Wellness"], img: nutritionImg },
  { title: "From Plate to Pillow: The Hidden Path of Sleep", categories: ["Sleep", "Nutrition", "Stress"], img: sleepImg },
  { title: "The Science of Stress: How Chronic Stress Alters Brain and Body", categories: ["Stress", "Cellular Health"], img: stressImg },
];

const catColors: Record<string, string> = {
  "Heart Health": "bg-red-500/10 text-red-600",
  Wellness: "bg-accent/10 text-accent",
  Healing: "bg-secondary/10 text-secondary",
  Nutrition: "bg-green-500/10 text-green-600",
  "Gut Health": "bg-amber-500/10 text-amber-600",
  Sleep: "bg-indigo-500/10 text-indigo-600",
  Stress: "bg-primary/10 text-primary",
  "Cellular Health": "bg-pink-500/10 text-pink-600",
};

const BlogSection = () => (
  <section id="blog" className="py-24 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">Latest Insights</p>
        <motion.h2
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Health & Wellness <span className="text-gradient-warm">Blog</span>
        </motion.h2>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          Evidence-based articles on healing, nutrition, mindfulness, and reversing lifestyle disorders.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.map((a, i) => (
          <AnimatedSection key={a.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all cursor-pointer border border-border"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={a.img}
                  alt={a.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {a.categories.map((cat) => (
                    <span key={cat} className={`text-[10px] font-heading font-semibold px-2 py-0.5 rounded-full ${catColors[cat] || 'bg-muted text-muted-foreground'}`}>
                      {cat}
                    </span>
                  ))}
                </div>
                <motion.h3
                  className="font-display text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors"
                  whileHover={{ x: 3 }}
                >
                  {a.title}
                </motion.h3>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
