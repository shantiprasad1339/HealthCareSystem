import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  [
    { name: "Alanur Meescher", role: "Founder", text: "Unique perspective, intuitive guidance. I feel more balanced and empowered since starting my yoga and mindfulness practice." },
    { name: "Kavita Ocha", role: "Founder", text: "Transformative and powerful. Our practice has completely changed the way we approach wellness for our community and families." },
    { name: "Gianikai Kalua", role: "Founder", text: "Incredible holistic approach with genuine care for every individual. The corporate programs transformed our team's wellbeing." },
  ],
  [
    { name: "Priya Sharma", role: "Client", text: "The Ayurveda sessions were life-changing. I found a deep connection to my health that I'd been missing for years." },
    { name: "David Chen", role: "Corporate Partner", text: "Our employees' productivity and happiness soared after integrating AnandBodh's programs into our workplace wellness." },
    { name: "Sarah Williams", role: "Yoga Student", text: "The personalized approach and genuine warmth of every session makes AnandBodh truly special and unique." },
  ],
];

const TestimonialsSection = () => {
  const [page, setPage] = useState(0);

  return (
    <section id="testimonials" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Testimonials</h2>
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
                <div key={t.name} className="bg-background rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-display text-sm font-bold text-primary">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">"{t.text}"</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === page ? "bg-primary" : "bg-border"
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
