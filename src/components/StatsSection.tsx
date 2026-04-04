import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: 10000, suffix: "+", label: "Happy Members", icon: "🧘" },
  { value: 500, suffix: "+", label: "Wellness Programs", icon: "🌿" },
  { value: 50, suffix: "+", label: "Expert Coaches", icon: "💫" },
  { value: 98, suffix: "%", label: "Success Rate", icon: "❤️" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      setCount(0);
      return;
    }
    let start = 0;
    const duration = 4000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold font-heading text-gradient-warm">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsSection = () => (
  <section className="py-20 bg-background relative overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-secondary blur-3xl" />
    </div>
    <div className="container mx-auto px-6 relative">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <AnimatedSection key={s.label} delay={i * 0.1} className="text-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
              transition={{ type: "spring", stiffness: 300 }}
              className="p-6 cursor-pointer"
            >
              <motion.div
                className="text-3xl mb-2"
                whileHover={{ scale: 1.3 }}
              >
                {s.icon}
              </motion.div>
              <Counter target={s.value} suffix={s.suffix} />
              <p className="text-muted-foreground font-body text-sm mt-2">{s.label}</p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
