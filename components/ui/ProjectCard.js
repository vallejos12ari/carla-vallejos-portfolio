import Image from "next/image";

export default function ProjectCard({ project = {}, labels, featured = false }) {
  if (!project.title) return null;

  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const generalFeatures = Array.isArray(project.generalFeatures) ? project.generalFeatures : [];
  const contributions = Array.isArray(project.contributions) ? project.contributions : [];
  const publishedCaptures = Array.isArray(project.captures)
    ? project.captures.filter((capture) => capture?.src)
    : [];
  const [primaryCapture, ...secondaryCaptures] = publishedCaptures;

  return (
    <article className={`rounded-lg border border-border bg-surface p-6 sm:p-8 ${featured ? "md:p-10" : ""}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          {project.context ? <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">{project.context}</p> : null}
          <h3 className={`mt-3 max-w-3xl font-serif font-semibold leading-tight tracking-tight text-foreground ${featured ? "text-4xl sm:text-5xl" : "text-2xl"}`}>
            {project.title}
          </h3>
          {project.subtitle ? <p className="mt-2 text-lg text-muted">{project.subtitle}</p> : null}
        </div>
        {project.status ? <p className="text-sm text-muted">{project.status}</p> : null}
      </div>

      {project.description ? <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">{project.description}</p> : null}

      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {labels.liveApplication}
        </a>
      ) : null}

      {technologies.length > 0 || generalFeatures.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {technologies.length > 0 ? (
            <div>
              <h4 className="font-serif text-xl font-semibold text-foreground">{labels.technology}</h4>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${labels.technology}: ${project.title}`}>
                {technologies.map((technology, index) => (
                  <li key={`${project.id ?? project.title}-technology-${index}`} className="rounded-full border border-border px-3 py-1.5 text-sm text-muted">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {generalFeatures.length > 0 ? (
            <div>
              <h4 className="font-serif text-xl font-semibold text-foreground">{labels.generalFeatures}</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                {generalFeatures.map((feature, index) => <li key={`${project.id ?? project.title}-feature-${index}`}>{feature}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {contributions.length > 0 ? (
        <div className="mt-8">
          <h4 className="font-serif text-xl font-semibold text-foreground">{labels.contributions}</h4>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {contributions.map((contribution, index) => <li key={`${project.id ?? project.title}-contribution-${index}`}>{contribution}</li>)}
          </ul>
        </div>
      ) : null}

      {primaryCapture ? (
        <div className="mt-8">
          <h4 className="font-serif text-xl font-semibold text-foreground">{labels.caseStudy}</h4>
          <figure className="mt-4 overflow-hidden rounded-md border border-border bg-background-secondary">
            <Image
              src={primaryCapture.src}
              alt={primaryCapture.alt ?? primaryCapture.label}
              width={primaryCapture.width ?? 1200}
              height={primaryCapture.height ?? 800}
              sizes="(min-width: 768px) 75vw, 100vw"
              className="h-auto w-full"
            />
            {primaryCapture.description ? <figcaption className="px-4 py-3 text-sm text-muted">{primaryCapture.description}</figcaption> : null}
          </figure>
        </div>
      ) : null}

      {secondaryCaptures.length > 0 ? (
        <div className="mt-8">
          <h4 className="font-serif text-xl font-semibold text-foreground">{labels.gallery}</h4>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {secondaryCaptures.map((capture) => (
              <figure key={capture.id} className="overflow-hidden rounded-md border border-border bg-background-secondary">
                <Image
                  src={capture.src}
                  alt={capture.alt ?? capture.label}
                  width={capture.width ?? 1200}
                  height={capture.height ?? 800}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full"
                />
                {capture.description ? <figcaption className="px-4 py-3 text-sm text-muted">{capture.description}</figcaption> : null}
              </figure>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}
