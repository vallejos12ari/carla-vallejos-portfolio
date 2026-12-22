import SectionTitle from "@/components/ui/SectionTitle";

export default function ContactSection({ content }) {
  return (
    <section id="contacto" className="border-t border-border py-24 sm:py-32" aria-labelledby="contact-title">
      <SectionTitle titleId="contact-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-lg leading-8 text-muted">{content.description}</p>
          <a
            href="mailto:it.vallejos.ari@gmail.com"
            className="mt-5 inline-flex text-lg font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {content.email}
          </a>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">{content.locationLabel}</p>
          <p className="mt-3 text-lg text-muted">{content.location}</p>
        </div>
      </div>
    </section>
  );
}
