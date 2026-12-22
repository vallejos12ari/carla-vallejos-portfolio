import SectionTitle from "@/components/ui/SectionTitle";

const experiences = [
  {
    period: "CoderHouse · 2025",
    role: "Tutora Freelance de React y JavaScript",
    description: "Tutorías a estudiantes, revisión de proyectos y acompañamiento en la resolución de desafíos prácticos con React y JavaScript.",
  },
  {
    period: "No Country · 2025",
    role: "Frontend Developer - Proyecto colaborativo",
    description: "Implementación de interfaces con HTML, CSS y JavaScript a partir de diseños provistos. Trabajo colaborativo, integración visual y uso de control de versiones.",
  },
  {
    period: "Independiente · 2024 · 6 meses",
    role: "Desarrolladora Web Freelance",
    description: "Desarrollo y optimización de sitios web utilizando PHP y CSS. Ajustes de interfaz, estilos, mantenimiento de páginas y colaboración en diseño UI/UX.",
  },
  {
    period: "Proyecto de desarrollo · 2024 · 6 meses",
    role: "Desarrolladora - Proyecto E-commerce de productos comestibles",
    description: "Participación durante seis meses en un proyecto e-commerce orientado a la comercialización de productos comestibles. Colaboración en tareas de desarrollo y evolución del sitio dentro de un proyecto de trabajo sostenido.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="border-t border-border py-24 sm:py-32" aria-labelledby="experience-title">
      <SectionTitle titleId="experience-title" eyebrow="Recorrido">
        Experiencia laboral
      </SectionTitle>

      <ol className="relative ml-2 border-l border-border">
        {experiences.map((experience, index) => (
          <li key={experience.role} className={`relative pl-8 ${index < experiences.length - 1 ? "pb-10" : ""}`}>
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
