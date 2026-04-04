import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Star } from "lucide-react";

const testimonials = [
  [
    { name: "Priya Sharma", role: "Lifestyle Reversal Member", text: "ĀnandBodh completely transformed my health. I reversed my pre-diabetes in just 3 months with their evidence-based protocols.", rating: 5 },
    { name: "Rajesh Kumar", role: "Corporate Partner", text: "Our employees' productivity soared 40% after integrating ĀnandBodh's corporate wellness programs. Incredible results!", rating: 5 },
    { name: "Dr. Anita Verma", role: "Ayurveda Practitioner", text: "The integration of ancient Ayurvedic wisdom with modern science at ĀnandBodh is truly unique and effective.", rating: 5 },
  ],
  [
    { name: "Sarah Williams", role: "Yoga Student", text: "The Soleus Activation Series changed my life. My chronic back pain is gone and I feel 10 years younger!", rating: 5 },
    { name: "David Chen", role: "Heart Health Member", text: "After following their heart health protocol, my cardiologist was amazed at my improved numbers. Evidence-based care works!", rating: 5 },
    { name: "Kavita Mehra", role: "Sleep Health Member", text: "I went from insomnia to sleeping like a baby. Their holistic approach to sleep health is revolutionary.", rating: 5 },
  ],
];

const TestimonialsSection = () => {
  const [page, setPage] = useState(0);

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">Success Stories</p>
          <motion.h2
            className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            What Our <span className="text-gradient-warm">Community</span> Says
          </motion.h2>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {testimonials[page].map((t) => (
                <motion.div
                  key={t.name}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px -12px hsl(28 95% 52% / 0.15)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-card rounded-2xl p-6 shadow-sm border border-border transition-all cursor-pointer"
                >
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-warm flex items-center justify-center font-heading text-sm font-bold text-white">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <motion.p
                        className="font-heading text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                        whileHover={{ x: 3 }}
                      >
                        {t.name}
                      </motion.p>
                      <p className="text-xs text-primary font-medium">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === page ? "gradient-warm scale-125" : "bg-border hover:bg-primary/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
