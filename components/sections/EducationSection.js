import SectionTitle from "@/components/ui/SectionTitle";

export default function EducationSection({ content }) {
  return (
    <section id="formacion" className="border-t border-border py-24 sm:py-32" aria-labelledby="education-title">
      <SectionTitle titleId="education-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <ol className="relative ml-2 border-l border-border">
        {content.items.map((item, index) => (
          <li key={item.period} className={`relative pl-8 ${index < content.items.length - 1 ? "pb-8" : ""}`}>
            <span className="absolute -left-[0.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">{item.period}</p>
            {item.title ? <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">{item.title}</h3> : null}
            {item.description ? <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">{item.description}</p> : null}
            {item.languages ? <ul className="mt-4 space-y-2 text-lg leading-8 text-muted">{item.languages.map((language) => <li key={language}>{language}</li>)}</ul> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
