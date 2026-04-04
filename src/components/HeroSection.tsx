import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const letterVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.5, delay: 0.3 + i * 0.03, ease: "easeOut" as const },
  }),
};

const AnimatedText = ({ text, className }: { text: string; className?: string }) => (
  <span className={className}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        custom={i}
        variants={letterVariants}
        initial="hidden"
        animate="visible"
        className="inline-block"
        style={{ display: char === " " ? "inline" : "inline-block" }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          src={heroBg}
          alt="Spiritual meditation with colorful energy aura"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="relative container mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-primary font-heading font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Rejuvenation • Vitality • Longevity
          </motion.p>

          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-4">
            <AnimatedText text="Increase Your " />
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8, type: "spring", stiffness: 120 }}
              className="text-gradient-warm inline-block"
            >
              Healthspan
            </motion.span>
            <br />
            <AnimatedText text="With Your Lifespan" />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="mb-2"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">ĀnandBodh</h2>
            <p className="text-primary font-heading font-medium text-lg">The Happy Life</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="mb-8"
          >
            <p className="text-white/90 font-heading font-semibold text-sm tracking-wide uppercase mb-1">
              First Integrated Ecosystem on
            </p>
            <p className="text-white/90 font-heading font-semibold text-sm tracking-wide uppercase">
              Health Solutions & Wellbeing
            </p>
            <p className="text-white/70 font-body italic mt-3 text-base">
              <span className="font-semibold not-italic">Evidence based</span> tools to{" "}
              <span className="font-semibold not-italic">reverse lifestyle disorders.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.7 }}
            className="flex gap-4 flex-wrap"
          >
            <motion.a
              href="#services"
              whileHover={{ scale: 1.08, boxShadow: "0 0 30px hsl(28 95% 52% / 0.5)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="px-8 py-3.5 rounded-full gradient-warm text-white font-heading font-semibold text-sm hover:shadow-xl transition-all"
            >
              Start Your Journey ✨
            </motion.a>
            <motion.a
              href="#programs"
              whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.15)", borderColor: "rgba(255,255,255,0.8)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="px-8 py-3.5 rounded-full border-2 border-white/40 text-white font-heading font-medium text-sm transition-all"
            >
              Explore Programs
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-primary/70 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
