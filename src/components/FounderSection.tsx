import AnimatedSection from "./AnimatedSection";
import founderImg from "@/assets/founder.jpg";

const FounderSection = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Founder</h2>
        <p className="text-muted-foreground font-body">Our holistic wellness story</p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="rounded-2xl overflow-hidden">
            <img
              src={founderImg}
              alt="AnandBodh Founder"
              loading="lazy"
              className="w-full h-auto object-cover"
              width={640}
              height={800}
            />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <h3 className="font-display text-2xl font-bold text-foreground mb-2">AnandBodh</h3>
          <div className="space-y-4 text-muted-foreground font-body text-sm leading-relaxed">
            <p>
              AnandBodh is a holistic wellness brand dedicated to helping individuals reclaim their health
              and reconnect with life through ancient healing practices combined with modern understanding.
            </p>
            <p>
              Our foundation is rooted in the belief that true wellness encompasses mind, body, and spirit.
              We bring together traditional Ayurvedic wisdom, therapeutic yoga, mindfulness practices, and
              personalized wellness consultations.
            </p>
            <p>
              Our vision is to create a world where wellness is accessible to all—building a community
              of mindful, healthy, and connected individuals committed to personal transformation.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-block mt-6 px-6 py-3 rounded-full border border-foreground text-foreground text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
          >
            Found Now
          </a>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default FounderSection;
