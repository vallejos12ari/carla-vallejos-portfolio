export default function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="max-w-4xl">
      <h1
        id="hero-title"
        className="font-serif text-6xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-8xl"
      >
        Carla Vallejos
      </h1>

      <p className="mt-6 font-serif text-3xl text-muted sm:text-4xl">
        Software Developer Jr.
      </p>

      <p className="mt-10 max-w-3xl text-xl leading-9 text-muted sm:text-2xl sm:leading-10">
        Desarrolladora de software junior con experiencia práctica en desarrollo
        web, proyectos colaborativos y aplicaciones académicas. Enfoque en
        JavaScript, React, bases de datos SQL y trabajo colaborativo con Git y
        GitHub.
      </p>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <a
          href="#proyectos"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#684f38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Ver proyectos
        </a>
        <a
          href="#contacto"
          className="inline-flex min-h-12 items-center justify-center rounded-md border border-accent px-6 py-3.5 text-base font-medium text-accent transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Contactarme
        </a>
      </div>
    </section>
  );
}
