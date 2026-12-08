import SkillsCard from "./SkillsCard";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section id="skills" className="mb-20 scroll-mt-28 sm:mb-28">
      <SectionHeader
        badge="Technical Stack"
        title="Technical Skills"
        subtitle="Languages, frameworks, databases, and tools I use to build modern applications."
      />
      <SkillsCard />
    </section>
  );
}
