const AboutSection = () => {
  return (
    <section id="om-oss" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-red font-medium tracking-wide uppercase text-sm mb-4">
            Om oss
          </p>
          <h2 className="heading-section text-foreground mb-6">
            Välkommen till Scamnum AB
          </h2>
          <div className="space-y-6 text-body text-muted-foreground">
            <p>
              Välkommen till Scamnum AB, specialister inom lackering och renovering. 
              Vi ger nytt liv åt dina möbler, dörrar och fönster med noggrant hantverk 
              och stor känsla för detaljer.
            </p>
            <p>
              Med fokus på kvalitet, hållbara material och ett professionellt utförande 
              strävar vi efter resultat som håller över tid. Oavsett om det gäller 
              uppfräschning, restaurering eller en helt ny finish anpassar vi arbetet 
              efter dina behov och önskemål.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div className="text-center">
              <p className="font-display text-4xl font-semibold text-red">15+</p>
              <p className="text-muted-foreground mt-2">År av erfarenhet</p>
            </div>
            <div className="text-center">
              <p className="font-display text-4xl font-semibold text-red">90%</p>
              <p className="text-muted-foreground mt-2">Nöjda kunder</p>
            </div>
            <div className="text-center">
              <p className="font-display text-4xl font-semibold text-red">100%</p>
              <p className="text-muted-foreground mt-2">Kvalitetsgaranti</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
