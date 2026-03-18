import { Paintbrush, Square, Sparkles } from "lucide-react";

const services = [
  {
    icon: Paintbrush,
    title: "Lackering av möbler",
    description: "Professionell lackering som ger möbler ett nytt och hållbart utseende.",
  },
  {
    icon: Square,
    title: "Renovering av fönster",
    description: "Omsorgsfull renovering som bevarar både funktion och utseende.",
  },
  {
    icon: Sparkles,
    title: "Ytbehandling & finish",
    description: "Noggrant utförd ytbehandling med fokus på detaljer och hållbarhet.",
  },
];

const ServicesSection = () => {
  return (
    <section id="tjanster" className="section-padding bg-cream">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <p className="text-red font-medium tracking-wide uppercase text-sm mb-4">
            Tjänster
          </p>
          <h2 className="heading-section text-foreground">
            Våra tjänster inom lackering och renovering
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-background p-8 rounded-lg shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-lg bg-red/10 flex items-center justify-center mb-6 group-hover:bg-red/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-red" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
