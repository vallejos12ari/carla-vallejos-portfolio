import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutSection({ content }) {
  return (
    <section id="sobre-mi" className="border-t border-border py-24 sm:py-32" aria-labelledby="about-title">
      <SectionTitle titleId="about-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <div className="grid gap-6 text-lg leading-8 text-muted md:grid-cols-2 md:gap-12">
        {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}
