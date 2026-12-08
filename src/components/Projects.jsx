import { useState } from "react";
import ProjectsCard from "./ProjectsCard";
import SectionHeader from "./SectionHeader";
import { projects } from "../data/projects";

const filters = [
  { id: "ALL", label: "All Projects" },
  { id: "WEB APPLICATION", label: "Web Apps" },
  { id: "MOBILE APPLICATION", label: "Mobile Apps" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter(
          (project) => project.category.toUpperCase() === activeFilter
        );

  return (
    <section id="projects" className="mb-20 scroll-mt-28 sm:mb-28">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <SectionHeader
            badge="Selected Work"
            title="Featured Projects"
            subtitle="Web and mobile applications crafted with clean architecture, modern UI, and real-time APIs."
          />
        </div>

        {/* Responsive Liquid Glass Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-1.5 self-start rounded-full bg-black/25 p-1.5 ring-1 ring-white/15 backdrop-blur-xl sm:mb-10 sm:self-auto">
          {filters.map((tab) => {
            const count =
              tab.id === "ALL"
                ? projects.length
                : projects.filter(
                    (p) => p.category.toUpperCase() === tab.id
                  ).length;
            const isActive = activeFilter === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-white/22 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_4px_12px_rgba(0,0,0,0.25)]"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-amber-300/25 text-amber-200"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ProjectsCard items={filteredProjects} />
    </section>
  );
}
