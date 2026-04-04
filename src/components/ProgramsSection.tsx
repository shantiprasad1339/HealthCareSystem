import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import mindfulness1 from "@/assets/mindfulness1.jpg";
import mindfulness2 from "@/assets/mindfulness2.jpg";
import yogaImg from "@/assets/yoga.jpg";
import corporateImg from "@/assets/corporate.jpg";

const programs = [
  { title: "Mindfulness Practices", desc: "Professional mindfulness practices and exercises", img: mindfulness1 },
  { title: "Yoga Retreats", desc: "Immersive yoga retreat experiences", img: yogaImg },
  { title: "Corporate Wellness", desc: "Workplace mindfulness and wellbeing programs", img: corporateImg },
  { title: "Mindfulness & Calm", desc: "Discover inner peace through guided practices", img: mindfulness2 },
];

const ProgramsSection = () => (
  <section id="programs" className="py-24 bg-secondary/50">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Programs</h2>
        <p className="text-muted-foreground font-body">Holistic wellness programs for every need</p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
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
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-lg font-semibold text-primary-foreground mb-1">{p.title}</h3>
                <p className="text-sm text-primary-foreground/70 font-body">{p.desc}</p>
                <span className="inline-block mt-2 text-xs font-medium text-primary-foreground/90">
                  Hover details →
                </span>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ProgramsSection;
