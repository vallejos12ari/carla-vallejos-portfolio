export default function SectionTitle({ eyebrow, children, description, titleId }) {
  return (
    <div className="section-title mx-auto mb-10 max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-3 justify-center text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={titleId} className="font-serif italic tracking-tight text-foreground">
        {children}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-8 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
