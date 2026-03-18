import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal py-12" role="contentinfo">
      <div className="container-narrow section-padding py-0">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Scamnum AB" className="h-14 w-auto bg-white rounded-full p-1" />
            <div>
              <p className="font-display text-xl font-semibold text-primary-foreground">
                Scamnum AB
              </p>
              <p className="text-primary-foreground/60 text-sm">
                Lackering & Renovering med Precision
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm" aria-label="Sidfotsnavigering">
            <a href="#om-oss" className="text-primary-foreground/70 hover:text-red transition-colors duration-200">
              Om oss
            </a>
            <a href="#tjanster" className="text-primary-foreground/70 hover:text-red transition-colors duration-200">
              Tjänster
            </a>
            <a href="#varfor-oss" className="text-primary-foreground/70 hover:text-red transition-colors duration-200">
              Varför oss
            </a>
            <a href="#kontakt" className="text-primary-foreground/70 hover:text-red transition-colors duration-200">
              Kontakt
            </a>
          </nav>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/50 text-sm">
            © {currentYear} Scamnum AB. Alla rättigheter förbehållna.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
