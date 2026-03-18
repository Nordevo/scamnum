import { Check } from "lucide-react";

const reasons = [
  "Noggrant hantverk med fokus på kvalitet",
  "Erfarenhet inom lackering och renovering",
  "Hög kvalitet och bra priser",
  "Resultat som håller över tid",
];

const WhyUsSection = () => {
  return (
    <section id="varfor-oss" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-red font-medium tracking-wide uppercase text-sm mb-4">
              Varför välja Scamnum AB
            </p>
            <h2 className="heading-section text-foreground mb-8">
              Därför väljer kunder oss
            </h2>
            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <li
                  key={index}
                  className="flex items-start gap-4 text-muted-foreground"
                >
                  <div className="w-6 h-6 rounded-full bg-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-red" />
                  </div>
                  <span className="text-lg">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-red/20 via-cream to-secondary rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <p className="font-display text-6xl font-bold text-red mb-4">15+</p>
                <p className="text-xl text-foreground font-medium">
                  År av dedikerat hantverk
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red/20 rounded-full blur-2xl" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-red/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
