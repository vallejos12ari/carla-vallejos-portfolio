import SectionTitle from "@/components/ui/SectionTitle";

export default function ResumeSection() {
  return (
    <section id="descargar-cv" className="border-t border-border py-24 sm:py-32" aria-labelledby="resume-title">
      <SectionTitle titleId="resume-title" eyebrow="Currículum">
        Descargar CV
      </SectionTitle>

      <div className="max-w-2xl rounded-lg border border-border bg-surface p-6 sm:p-8">
        <p className="text-lg leading-8 text-muted">
          Descargá mi CV para conocer mi formación, experiencia y proyectos técnicos.
        </p>
        <a
          href="/cv.pdf"
          download="CV_Carla_Vallejos.pdf"
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#684f38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Descargar CV
        </a>
      </div>
    </section>
  );
}
