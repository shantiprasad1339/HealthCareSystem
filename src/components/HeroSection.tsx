import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Spiritual meditation with colorful energy aura" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="relative container mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-primary font-heading font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Rejuvenation • Vitality • Longevity
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-4"
          >
            Increase Your{" "}
            <span className="text-gradient-warm">Healthspan</span>
            <br />
            With Your Lifespan
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mb-2"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">ĀnandBodh</h2>
            <p className="text-primary font-heading font-medium text-lg">The Happy Life</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex gap-4 flex-wrap"
          >
            <a
              href="#services"
              className="px-8 py-3.5 rounded-full gradient-warm text-white font-heading font-semibold text-sm hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              Start Your Journey ✨
            </a>
            <a
              href="#programs"
              className="px-8 py-3.5 rounded-full border-2 border-white/40 text-white font-heading font-medium text-sm hover:bg-white/10 hover:border-white/60 transition-all"
            >
              Explore Programs
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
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
