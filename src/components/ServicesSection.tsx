import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import yogaImg from "@/assets/yoga.jpg";
import ayurvedaImg from "@/assets/ayurveda.jpg";
import therapyImg from "@/assets/therapy.jpg";
import corporateImg from "@/assets/corporate.jpg";

const services = [
  { title: "Yoga & Movement", desc: "Therapeutic yoga to activate your body's innate healing", img: yogaImg, color: "from-primary/80" },
  { title: "Ayurveda", desc: "Ancient wisdom meets modern science for lasting health", img: ayurvedaImg, color: "from-secondary/80" },
  { title: "Healing Therapy", desc: "Holistic therapies to restore mind-body harmony", img: therapyImg, color: "from-accent/80" },
  { title: "Corporate Wellness", desc: "Transform workplace wellbeing & productivity", img: corporateImg, color: "from-primary/80" },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-primary font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-2">What We Offer</p>
        <motion.h2
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Our <span className="text-gradient-warm">Health Solutions</span>
        </motion.h2>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          Evidence-based tools and ancient healing practices combined with modern understanding to reverse lifestyle disorders.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-shadow"
            >
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${s.color} via-foreground/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity`} />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.h3
                  className="font-display text-xl font-bold text-white mb-1 transition-colors group-hover:text-primary"
                  whileHover={{ x: 5 }}
                >
                  {s.title}
                </motion.h3>
                <p className="text-sm text-white/80 font-body">{s.desc}</p>
                <motion.span
                  className="inline-block mt-3 text-xs font-heading font-semibold text-primary bg-white/90 px-4 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Explore →
                </motion.span>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
