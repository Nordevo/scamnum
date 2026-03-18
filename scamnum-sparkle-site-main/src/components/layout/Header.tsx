import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#om-oss", label: "Om oss" },
    { href: "#tjanster", label: "Tjänster" },
    { href: "#varfor-oss", label: "Varför oss" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-narrow section-padding py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="Scamnum AB" className="h-14 w-auto drop-shadow-sm" style={{ imageRendering: 'crisp-edges' }} />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Huvudnavigering">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
            >
              {link.label}
            </button>
          ))}
          <Button variant="gold" onClick={() => scrollToSection("#kontakt")}>
            Kontakta oss
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Stäng meny" : "Öppna meny"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav id="mobile-nav" className="md:hidden bg-background border-b border-border animate-fade-in" aria-label="Mobilnavigering">
          <div className="container-narrow px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2"
              >
                {link.label}
              </button>
            ))}
            <Button variant="gold" onClick={() => scrollToSection("#kontakt")} className="mt-2">
              Kontakta oss
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
