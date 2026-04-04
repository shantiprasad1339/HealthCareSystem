import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import mindfulness1 from "@/assets/mindfulness1.jpg";
import mindfulness2 from "@/assets/mindfulness2.jpg";
import yogaImg from "@/assets/yoga.jpg";
import corporateImg from "@/assets/corporate.jpg";

const programs = [
  { title: "Soleus Activation Series", desc: "Revolutionary movement protocol for metabolic health", img: mindfulness1, tag: "Popular" },
  { title: "Yoga Retreats", desc: "Immersive healing experiences in nature", img: yogaImg, tag: "New" },
  { title: "Corporate Wellness", desc: "Transform workplace wellbeing & productivity", img: corporateImg, tag: "Enterprise" },
  { title: "Mindfulness & Calm", desc: "Master inner peace through guided practices", img: mindfulness2, tag: "Beginner" },
];

const tagColors: Record<string, string> = {
  Popular: "gradient-warm",
  New: "gradient-cool",
  Enterprise: "gradient-nature",
  Beginner: "gradient-sunset",
};

const ProgramsSection = () => (
  <section id="programs" className="py-24 bg-foreground text-white relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-secondary blur-3xl" />
    </div>

    <div className="container mx-auto px-6 relative">
      <AnimatedSection className="text-center mb-16">
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">Programs & Workshops</p>
        <motion.h2
          className="font-display text-3xl md:text-5xl font-bold mb-4"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Transform Your <span className="text-gradient-warm">Life</span>
        </motion.h2>
        <p className="text-white/60 font-body max-w-2xl mx-auto">
          Join our evidence-based wellness programs designed to reverse lifestyle disorders and build lasting health.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {programs.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.12}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className={`${tagColors[p.tag]} text-white text-xs font-heading font-semibold px-3 py-1 rounded-full`}>
                  {p.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.h3
                  className="font-display text-xl font-bold text-white mb-1 transition-colors group-hover:text-primary"
                  whileHover={{ x: 5 }}
                >
                  {p.title}
                </motion.h3>
                <p className="text-sm text-white/70 font-body">{p.desc}</p>
                <motion.span
                  whileHover={{ x: 5 }}
                  className="inline-block mt-3 text-xs font-heading font-semibold text-primary hover:text-white transition-colors cursor-pointer"
                >
                  Learn More →
                </motion.span>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ProgramsSection;
