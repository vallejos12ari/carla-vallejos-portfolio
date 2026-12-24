import SectionTitle from "@/components/ui/SectionTitle";
export default function TechnologiesSection({ content }) {
  return (
    <section id="tecnologias" className="border-t border-border py-24 sm:py-32" aria-labelledby="technologies-title">
      <SectionTitle titleId="technologies-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <div className="skills-grid grid grid-cols-1">
        {content.groups.map((group) => (
          <div key={group.id} className="rounded-lg border border-border bg-surface p-6">
            <h3 className="font-serif text-2xl font-semibold text-foreground">{group.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.title}>
              {group.items.map((technology) => (
                <li key={`${group.id}-${technology}`} className="rounded-full border border-border px-3 py-1.5 text-sm text-muted">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-accent/40 bg-surface p-6">
        <h3 className="font-serif text-2xl font-semibold text-foreground">{content.learningTitle}</h3>
        <p className="mt-3 text-lg leading-8 text-muted">{content.learningText}</p>
      </div>
    </section>
  );
}
