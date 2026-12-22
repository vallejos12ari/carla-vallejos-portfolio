import SectionTitle from "@/components/ui/SectionTitle";

export default function EducationSection() {
  return (
    <section id="formacion" className="border-t border-border py-24 sm:py-32" aria-labelledby="education-title">
      <SectionTitle titleId="education-title" eyebrow="Formación">
        Formación académica
      </SectionTitle>

      <ol className="relative ml-2 border-l border-border">
        <li className="relative pl-8 pb-8">
          <span className="absolute -left-[0.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">Universidad de Palermo · 2026 - actualidad</p>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">
            Ingeniería en Informática
          </h3>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
            Estudiante de primer año.
          </p>
        </li>
        <li className="relative pl-8 pb-8">
          <span className="absolute -left-[0.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">Universidad Tecnológica Nacional (UTN) · 2024 - diciembre de 2026</p>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">Tecnicatura Universitaria en Programación</h3>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">Egresada.</p>
        </li>
        <li className="relative pl-8 pb-8">
          <span className="absolute -left-[0.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">Formación complementaria</p>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">CoderHouse: HTML/CSS, JavaScript y React (2021). Curso de Bases de Datos - MaxiPrograma (2025).</p>
        </li>
        <li className="relative pl-8">
          <span className="absolute -left-[0.35rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">Idiomas</p>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">Competencias lingüísticas</h3>
          <ul className="mt-4 space-y-2 text-lg leading-8 text-muted">
            <li>Inglés — B2</li>
            <li>Alemán — A2</li>
            <li>Francés — A2</li>
          </ul>
        </li>
      </ol>
    </section>
  );
}
