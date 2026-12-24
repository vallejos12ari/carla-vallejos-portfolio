import ProjectCard from "@/components/ui/ProjectCard";
import SectionTitle from "@/components/ui/SectionTitle";
export default function ProjectsSection({ content }) {
  const captures = content.data.featured.captures.map((capture) => ({
    ...content.data.captures.find((asset) => asset.id === capture.id),
    ...capture,
  }));

  return (
    <section id="proyectos" className="border-t border-border py-24 sm:py-32" aria-labelledby="projects-title">
      <SectionTitle titleId="projects-title" eyebrow={content.eyebrow}>
        {content.title}
      </SectionTitle>

      <ProjectCard project={{ ...content.data.featured, id: content.data.featuredId, href: content.data.featuredHref, technologies: content.data.featuredTechnologies, captures }} labels={content.data.labels} featured />

      <div className="mt-16">
        <h3 className="font-serif text-3xl font-semibold tracking-tight text-foreground">{content.data.labels.otherProjects}</h3>
        <div className="projects-grid mt-6 grid grid-cols-1">
          {content.data.academic.map((project) => <ProjectCard key={project.id} project={project} labels={content.data.labels} />)}
        </div>
      </div>
    </section>
  );
}
