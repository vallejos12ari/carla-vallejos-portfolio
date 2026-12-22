import SectionTitle from "@/components/ui/SectionTitle";

export default function ResumeSection({ content }) {
  return (
    <section id="descargar-cv" className="border-t border-border py-24 sm:py-32" aria-labelledby="resume-title">
      <SectionTitle titleId="resume-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <div className="max-w-2xl rounded-lg border border-border bg-surface p-6 sm:p-8">
        <p className="text-lg leading-8 text-muted">
          {content.description}
        </p>
        {content.note ? <p className="mt-3 text-sm text-muted">{content.note}</p> : null}
        <a
          href={`/${content.filename}`}
          download={content.filename}
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {content.button}
        </a>
      </div>
    </section>
  );
}
