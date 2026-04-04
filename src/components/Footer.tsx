import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground py-16">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-full gradient-warm flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <h3 className="font-display text-lg font-bold text-white">ĀnandBodh</h3>
          </div>
          <p className="text-primary font-heading font-medium text-sm mb-3">The Happy Life</p>
          <p className="text-sm text-white/50 font-body leading-relaxed">
            First integrated ecosystem on health solutions & wellbeing. Evidence-based tools to reverse lifestyle disorders.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-primary mb-4">Health Solutions</h4>
          <div className="space-y-2">
            {["Yoga & Movement", "Ayurveda", "Naturopathy", "Nutrition", "Heart Health", "Sleep Health"].map((link) => (
              <a key={link} href="#services" className="block text-sm text-white/50 hover:text-primary font-body transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-primary mb-4">Programs</h4>
          <div className="space-y-2">
            {["Soleus Activation", "Yoga Retreats", "Corporate Wellness", "Lifestyle Reversal", "Mindfulness Training"].map((link) => (
              <a key={link} href="#programs" className="block text-sm text-white/50 hover:text-primary font-body transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-primary mb-4">Connect</h4>
          <p className="text-sm text-white/50 font-body">info@anandbodh.com</p>
          <p className="text-sm text-white/50 font-body mt-1">+91 98765 43210</p>
          <div className="flex gap-3 mt-4">
            {["Instagram", "YouTube", "LinkedIn"].map((social) => (
              <a key={social} href="#" className="text-xs text-white/40 hover:text-primary font-heading font-medium transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/30 font-body">
          © 2026 ĀnandBodh. All rights reserved.
        </p>
        <p className="text-xs text-white/30 font-body flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-primary fill-primary" /> for a healthier world
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
