import { FaGithub } from "react-icons/fa";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import FindBookImg from "../assets/Find-Book.png";
import CalculatorImg from "../assets/Calculator-App.png";
import HolaWeatherImg from "../assets/Hola-Weather.png";
import GlassCard from "./GlassCard";

const projects = [
  {
    title: "Find Book",
    desc: "Find books by title, author, or genre using Google Books API.",
    tags: ["React", "JavaScript", "Google API"],
    repo: "https://github.com/Lyrothanak9/Find-Book-project.git",
    img: FindBookImg,
    link: "https://find-book-project.vercel.app/",
  },
  {
    title: "Calculator App",
    desc: "A simple and responsive calculator built with Flutter.",
    tags: ["Flutter", "Dart"],
    repo: "https://github.com/Lyrothanak9/Calculator-App.git",
    img: CalculatorImg,
  },
  {
    title: "Hola Weather",
    desc: "Real-time weather app using API to fetch data for any city.",
    tags: ["Next.js", "TypeScript", "API"],
    repo: "https://github.com/Lyrothanak9/Holo-Weather.git",
    img: HolaWeatherImg,
    link: "https://holo-weather.vercel.app/",
  },
];

export default function ProjectsCard() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => {
        const previewHref = project.link || project.repo;

        return (
          <GlassCard
            as="article"
            key={project.title}
            className="rounded-[28px] p-3.5 transition-transform duration-300 hover:-translate-y-1.5"
          >
            <div className="flex h-full flex-col">
              {/* Framed Preview Viewport */}
              <a
                href={previewHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group/img relative block h-48 overflow-hidden rounded-[20px] bg-slate-900/60 ring-1 ring-white/20 sm:h-52"
              >
                <img
                  src={project.img}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                {/* Floating Status Badge */}
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/55 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
                  {project.link ? (
                    <>
                      Live Demo
                      <HiOutlineArrowUpRight className="h-3 w-3 text-amber-300" />
                    </>
                  ) : (
                    "Mobile App"
                  )}
                </span>
              </a>

              {/* Project Content */}
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {project.desc}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={`${project.title}-${tag}`}
                      className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-100 ring-1 ring-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex items-center gap-2.5 border-t border-white/15 pt-4">
                  {project.link ? (
                    <>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-btn-primary flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold sm:text-sm"
                      >
                        Live Demo
                        <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-btn-secondary flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold sm:text-sm"
                      >
                        <FaGithub className="h-4 w-4" />
                        Code
                      </a>
                    </>
                  ) : (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold sm:text-sm"
                    >
                      <FaGithub className="h-4 w-4" />
                      View Repository
                    </a>
                  )}
                </div>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
