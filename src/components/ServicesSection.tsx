import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import yogaImg from "@/assets/yoga.jpg";
import ayurvedaImg from "@/assets/ayurveda.jpg";
import therapyImg from "@/assets/therapy.jpg";
import corporateImg from "@/assets/corporate.jpg";

const services = [
  { title: "Yoga", desc: "Discover Balance with Yoga", img: yogaImg },
  { title: "Ayurveda", desc: "Traditional herbs and oils", img: ayurvedaImg },
  { title: "Therapy", desc: "Consultation & calm therapy", img: therapyImg },
  { title: "Corporate", desc: "Employee mindfulness activity", img: corporateImg },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Services</h2>
        <p className="text-muted-foreground font-body">High-quality wellness and holistic offerings</p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-xl font-semibold text-primary-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-primary-foreground/80 font-body">{s.desc}</p>
                <span className="inline-block mt-2 text-xs font-medium text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                  Learn More →
                </span>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
