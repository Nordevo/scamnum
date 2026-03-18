import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Image with lazy loading */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Professionell lackering av möbler i en verkstad"
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/50" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-narrow section-padding text-center md:text-left max-w-4xl mx-auto pt-32">
        <div className="animate-fade-up">
          <p className="text-red font-medium tracking-wide uppercase text-sm mb-4">
            Lackering & Renovering med Precision
          </p>
          <h1 id="hero-heading" className="heading-display text-primary-foreground mb-6">
            Professionell lackering och renovering i hög kvalitet
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-8 leading-relaxed">
            Scamnum AB ger nytt liv åt möbler, dörrar och fönster genom noggrant hantverk och känsla för detaljer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="gold" size="xl" onClick={() => scrollToSection("#kontakt")}>
              Kontakta oss
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
