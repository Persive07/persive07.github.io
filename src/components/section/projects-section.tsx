import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
      {DATA.projects.map((project, id) => (
        <BlurFade
          key={project.title}
          delay={0.05 + id * 0.08}
          inView
          className="h-full"
        >
          <ProjectCard
            href={project.href}
            title={project.title}
            description={project.description}
            dates={project.dates}
            tags={project.tags}
            image={project.image}
            cover={project.cover}
            imagePosition={project.imagePosition}
            links={project.links}
          />
        </BlurFade>
      ))}
    </div>
  );
}
