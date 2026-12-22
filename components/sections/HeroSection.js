export default function HeroSection({ content }) {
  return (
    <section aria-labelledby="hero-title" className="max-w-4xl">
      <h1
        id="hero-title"
        className="font-serif text-6xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-8xl"
      >
        {content.title}
      </h1>

      <p className="mt-6 font-serif text-3xl text-muted sm:text-4xl">
        {content.role}
      </p>

      <p className="mt-10 max-w-3xl text-xl leading-9 text-muted sm:text-2xl sm:leading-10">
        {content.description}
      </p>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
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
    </section>
  );
}
