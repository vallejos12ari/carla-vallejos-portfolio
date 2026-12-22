import SectionTitle from "@/components/ui/SectionTitle";

export default function ExperienceSection({ content }) {
  return (
    <section id="experiencia" className="border-t border-border py-24 sm:py-32" aria-labelledby="experience-title">
      <SectionTitle titleId="experience-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <ol className="relative ml-2 border-l border-border">
        {content.items.map((experience, index) => (
          <li key={experience.role} className={`relative pl-8 ${index < content.items.length - 1 ? "pb-10" : ""}`}>
            <span className="absolute -left-[0.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">{experience.period}</p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">{experience.role}</h3>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">{experience.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
