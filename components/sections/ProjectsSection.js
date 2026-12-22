import ProjectCard from "@/components/ui/ProjectCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { academicProjects, featuredProject } from "@/data/portfolio";

export default function ProjectsSection() {
  return (
    <section id="proyectos" className="border-t border-border py-24 sm:py-32" aria-labelledby="projects-title">
      <SectionTitle titleId="projects-title">
        Proyectos
      </SectionTitle>

      <ProjectCard project={featuredProject} featured />

      <div className="mt-16">
        <h3 className="font-serif text-3xl font-semibold tracking-tight text-foreground">Otros proyectos</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {academicProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
