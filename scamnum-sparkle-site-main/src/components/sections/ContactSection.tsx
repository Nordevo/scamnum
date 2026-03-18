import { Mail, Phone, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "E-post",
    value: "andreas@scamnum.se",
    href: "mailto:andreas@scamnum.se",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "070-970 39 38",
    href: "tel:+46709703938",
  },
  {
    icon: MapPin,
    label: "Verksamhetsområde",
    value: "Sandviken",
    href: null,
  },
];

const ContactSection = () => {
  return (
    <section id="kontakt" className="section-padding bg-cream">
      <div className="container-narrow">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-red font-medium tracking-wide uppercase text-sm mb-4">
            Kontakt
          </p>
          <h2 className="heading-section text-foreground mb-6">
            Kontakta oss
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            Kontakta oss om du är intresserad av våra tjänster eller vill veta mer.
            Vi hjälper dig gärna och återkommer så snart som möjligt.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="bg-background p-8 rounded-lg shadow-soft text-center"
              >
                <div className="w-14 h-14 rounded-full bg-red/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-red" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-lg font-medium text-foreground hover:text-red transition-colors duration-200"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-lg font-medium text-foreground">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
