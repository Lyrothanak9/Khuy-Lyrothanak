import ProjectsCard from "./ProjectsCard";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  return (
    <section id="projects" className="mb-20 scroll-mt-28 sm:mb-28">
      <SectionHeader
        badge="Selected Work"
        title="Featured Projects"
        subtitle="Mobile and web applications built with modern frameworks and real-time APIs."
      />
      <ProjectsCard />
    </section>
  );
}
