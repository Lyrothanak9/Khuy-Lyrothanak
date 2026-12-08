import { createElement } from "react";
import {
  SiFlutter,
  SiGit,
  SiKotlin,
  SiLinux,
  SiMysql,
  SiPhp,
  SiPython,
} from "react-icons/si";
import GlassCard from "./GlassCard";

const skills = [
  {
    icon: SiFlutter,
    label: "Flutter",
    category: "Mobile UI",
    accent: "text-sky-300 group-hover/glass:shadow-[0_0_24px_rgba(125,211,252,0.35)]",
  },
  {
    icon: SiKotlin,
    label: "Kotlin",
    category: "Android",
    accent: "text-violet-300 group-hover/glass:shadow-[0_0_24px_rgba(196,181,253,0.35)]",
  },
  {
    icon: SiPhp,
    label: "PHP",
    category: "Backend",
    accent: "text-indigo-200 group-hover/glass:shadow-[0_0_24px_rgba(199,210,254,0.35)]",
  },
  {
    icon: SiPython,
    label: "Python",
    category: "Scripting",
    accent: "text-amber-200 group-hover/glass:shadow-[0_0_24px_rgba(253,230,138,0.35)]",
  },
  {
    icon: SiMysql,
    label: "MySQL",
    category: "Database",
    accent: "text-cyan-200 group-hover/glass:shadow-[0_0_24px_rgba(165,243,252,0.35)]",
  },
  {
    icon: SiGit,
    label: "Git",
    category: "Versioning",
    accent: "text-orange-300 group-hover/glass:shadow-[0_0_24px_rgba(253,186,116,0.35)]",
  },
  {
    icon: SiLinux,
    label: "Linux",
    category: "System",
    accent: "text-amber-100 group-hover/glass:shadow-[0_0_24px_rgba(254,243,199,0.35)]",
  },
];

export default function SkillsCard() {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-7">
      {skills.map(({ icon, label, category, accent }) => (
        <GlassCard
          key={label}
          className="rounded-3xl p-4 transition-transform duration-300 hover:-translate-y-1.5 sm:p-5"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <div
              className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/25 transition-all duration-300 group-hover/glass:scale-110 group-hover/glass:bg-white/18 sm:h-14 sm:w-14 ${accent}`}
            >
              {createElement(icon, {
                className: "text-2xl sm:text-3xl",
              })}
            </div>
            <span className="text-sm font-bold tracking-tight text-white">
              {label}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-white/60">
              {category}
            </span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
