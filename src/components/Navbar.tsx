import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = ["Home", "Services", "Programs", "Blog", "About", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-primary/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 h-[var(--nav-height)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-warm flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className={`font-display text-xl font-bold tracking-wide ${scrolled ? 'text-foreground' : 'text-white'}`}>
            ĀnandBodh
          </span>
          <span className={`text-xs font-body ${scrolled ? 'text-primary' : 'text-primary'} font-medium hidden sm:block`}>
            The Happy Life
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-sm font-body font-medium transition-colors hover:text-primary ${
                scrolled ? 'text-foreground/70' : 'text-white/80 hover:text-white'
              }`}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="px-5 py-2 text-sm font-medium rounded-full gradient-warm text-white hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            Join Now
          </button>
        </div>

        <button className={`md:hidden ${scrolled ? 'text-foreground' : 'text-white'}`} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-t border-border"
          >
            <div className="flex flex-col items-center gap-4 py-6">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-sm font-body text-foreground/80 hover:text-primary transition-colors"
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                className="px-5 py-2 text-sm font-medium rounded-full gradient-warm text-white"
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
