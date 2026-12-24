import Landscape from "@/components/ui/Landscape";

export default function HeroSection({ content }) {
  return (
    <section aria-labelledby="hero-title" className="grid place-items-center text-center">
      <h1 id="hero-title" className="font-serif text-foreground">
        {content.title}
      </h1>

      <p className="hero-role row-start-1 text-accent">
        {content.role}
      </p>

      <p className="hero-summary text-muted">
        {content.description}
      </p>

      <div className="hero-actions mt-8 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
        <a
          href="#proyectos"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-6 py-3.5 text-base font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {content.projects}
        </a>
        <a
          href="#contacto"
          className="inline-flex min-h-12 items-center justify-center rounded-md border border-accent bg-transparent px-6 py-3.5 text-base font-medium text-accent transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {content.contact}
        </a>
      </div>
      <Landscape />
    </section>
  );
}
