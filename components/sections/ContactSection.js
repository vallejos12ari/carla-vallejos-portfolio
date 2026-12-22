import SectionTitle from "@/components/ui/SectionTitle";

export default function ContactSection() {
  return (
    <section id="contacto" className="border-t border-border py-24 sm:py-32" aria-labelledby="contact-title">
      <SectionTitle titleId="contact-title" eyebrow="Contacto">
        Hablemos
      </SectionTitle>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-lg leading-8 text-muted">Estoy disponible para oportunidades como Software Developer Jr.</p>
          <a
            href="mailto:it.vallejos.ari@gmail.com"
            className="mt-5 inline-flex text-lg font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            it.vallejos.ari@gmail.com
          </a>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">Ubicación</p>
          <p className="mt-3 text-lg text-muted">Los Polvorines, Buenos Aires, Argentina</p>
        </div>
      </div>
    </section>
  );
}
