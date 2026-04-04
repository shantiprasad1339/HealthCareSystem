import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { useState } from "react";
import { ThumbsUp, ThumbsDown, Send } from "lucide-react";

const emojis = [
  { label: "Terrible", emoji: "😞", color: "hover:bg-destructive/10" },
  { label: "Bad", emoji: "😕", color: "hover:bg-primary/10" },
  { label: "Okay", emoji: "😐", color: "hover:bg-amber-500/10" },
  { label: "Good", emoji: "🙂", color: "hover:bg-accent/10" },
  { label: "Amazing", emoji: "😄", color: "hover:bg-green-500/10" },
];

const FeedbackSection = () => {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [recommend, setRecommend] = useState<boolean | null>(null);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
          {/* Left - Social Proof */}
          <AnimatedSection>
            <div className="relative">
              <motion.div
                className="bg-card rounded-2xl border border-border p-8 shadow-lg"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full gradient-warm flex items-center justify-center">
                    <span className="text-white text-lg">🌍</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-lg">Global Community</h3>
                    <p className="text-muted-foreground text-xs">Trusted by thousands worldwide</p>
                  </div>
                </div>
                {/* Mini testimonial cards */}
                {[
                  { name: "Aiden Beckner", text: "You will be happy forever. Life changing experience!", stars: 5, color: "border-l-accent" },
                  { name: "Katherine Langford", text: "Workplace spirituality is a needed concept that is finally accessible.", stars: 5, color: "border-l-secondary" },
                  { name: "Mike Bozovic", text: "Nothing can describe what this program does for your soul.", stars: 5, color: "border-l-primary" },
                ].map((t, i) => (
                  <motion.div
                    key={t.name}
                    className={`border-l-4 ${t.color} bg-muted/50 rounded-r-lg p-3 mb-3 last:mb-0`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.2 + i * 0.15 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 rounded-full gradient-sunset flex items-center justify-center text-white text-[10px] font-bold">
                        {t.name[0]}
                      </div>
                      <span className="font-heading font-semibold text-xs text-foreground">{t.name}</span>
                      <span className="text-primary text-xs">{"★".repeat(t.stars)}</span>
                    </div>
                    <p className="text-muted-foreground text-xs italic">"{t.text}"</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right - Feedback Form */}
          <AnimatedSection delay={0.2}>
            <motion.div
              className="bg-card rounded-2xl border border-border p-8 shadow-lg"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full gradient-cool flex items-center justify-center">
                  <span className="text-white text-sm">📝</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">App Feedback</h3>
              </div>

              <p className="text-primary font-heading font-semibold text-sm mb-4">
                How would you rate your experience?
              </p>

              <div className="flex gap-3 mb-6">
                {emojis.map((e, i) => (
                  <motion.button
                    key={e.label}
                    onClick={() => setSelectedRating(i)}
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center text-xl transition-all ${
                      selectedRating === i
                        ? "border-primary bg-primary/10 scale-110"
                        : "border-border " + e.color
                    }`}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.1 * i }}
                  >
                    {e.emoji}
                  </motion.button>
                ))}
              </div>

              <div className="space-y-3 mb-5">
                <motion.textarea
                  placeholder="Tell us about your experience"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground font-body text-sm resize-none focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all"
                  rows={3}
                  whileFocus={{ borderColor: "hsl(28 95% 52%)" }}
                />
                <motion.input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground font-body text-sm focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all"
                />
                <motion.input
                  type="email"
                  placeholder="Email *"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground font-body text-sm focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all"
                />
              </div>

              <p className="text-primary font-heading font-semibold text-sm mb-3">
                Would you like to recommend the program?
              </p>
              <div className="flex gap-3 mb-5">
                {[
                  { label: "Yup", icon: ThumbsUp, val: true, activeColor: "bg-accent text-white" },
                  { label: "Nops", icon: ThumbsDown, val: false, activeColor: "bg-destructive text-white" },
                ].map((opt) => (
                  <motion.button
                    key={opt.label}
                    onClick={() => setRecommend(opt.val)}
                    className={`flex items-center gap-2 px-5 py-2 rounded-full border text-sm font-heading font-semibold transition-all ${
                      recommend === opt.val
                        ? opt.activeColor + " border-transparent"
                        : "border-border text-muted-foreground hover:border-primary"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <opt.icon className="w-4 h-4" />
                    {opt.label}
                  </motion.button>
                ))}
              </div>

              <motion.button
                className="w-full py-3 rounded-xl gradient-warm text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
                whileHover={{ scale: 1.03, boxShadow: "0 0 25px hsl(28 95% 52% / 0.4)" }}
                whileTap={{ scale: 0.97 }}
              >
                <Send className="w-4 h-4" />
                Submit
              </motion.button>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;
