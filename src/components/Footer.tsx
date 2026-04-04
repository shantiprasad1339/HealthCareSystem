const Footer = () => (
  <footer className="bg-foreground py-12">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="font-display text-lg font-semibold text-primary-foreground mb-3">AnandBodh</h3>
          <p className="text-sm text-primary-foreground/60 font-body">
            Holistic wellness brand focused on reclaiming health and connecting life.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold text-primary-foreground mb-3">Quick Links</h4>
          <div className="space-y-2">
            {["Home", "Services", "Programs", "About", "Testimonials"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-sm text-primary-foreground/60 hover:text-primary-foreground/90 font-body transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold text-primary-foreground mb-3">Contact</h4>
          <p className="text-sm text-primary-foreground/60 font-body">info@anandbodh.com</p>
          <p className="text-sm text-primary-foreground/60 font-body mt-1">+91 98765 43210</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 pt-6 text-center">
        <p className="text-xs text-primary-foreground/40 font-body">
          © 2026 AnandBodh. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
