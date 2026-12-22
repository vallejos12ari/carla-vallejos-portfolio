import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutSection() {
  return (
    <section id="sobre-mi" className="border-t border-border py-24 sm:py-32" aria-labelledby="about-title">
      <SectionTitle titleId="about-title" eyebrow="Perfil">
        Sobre mí
      </SectionTitle>

      <div className="grid gap-6 text-lg leading-8 text-muted md:grid-cols-2 md:gap-12">
        <p>
          Soy egresada de la Tecnicatura Universitaria en Programación de la UTN
          y estudiante de primer año de Ingeniería en Informática en la
          Universidad de Palermo. Actualmente trabajo como desarrolladora de
          software junior.
        </p>
        <p>
          Cuento con experiencia práctica en desarrollo web freelance, tutorías
          de React y JavaScript, proyectos colaborativos y aplicaciones
          académicas. También aplico prompt engineering, debugging asistido por
          IA, code review y planificación en mi trabajo de desarrollo.
        </p>
      </div>
    </section>
  );
}
