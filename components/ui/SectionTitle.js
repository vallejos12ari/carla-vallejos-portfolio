export default function SectionTitle({ eyebrow, children, description, titleId }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={titleId} className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {children}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-8 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
