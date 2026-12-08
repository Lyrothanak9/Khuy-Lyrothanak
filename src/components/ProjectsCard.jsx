import { FaGithub } from "react-icons/fa";
import {
  HiOutlineArrowUpRight,
  HiOutlineCheckCircle,
  HiOutlineCommandLine,
  HiOutlineDevicePhoneMobile,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { SiFlutter, SiReact, SiSupabase, SiTailwindcss } from "react-icons/si";
import bgScreen from "../assets/image_screen.avif";
import GlassCard from "./GlassCard";

function ProjectVisualFallback({ variant, name }) {
  if (variant === "kottok") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950/90 to-emerald-950/80 p-4">
        {/* Ambient orbs */}
        <div className="pointer-events-none absolute -top-10 -left-10 h-36 w-36 rounded-full bg-sky-400/25 blur-2xl" />
        <div className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full bg-emerald-400/25 blur-2xl" />

        {/* Sculpted Mobile Note App Frame */}
        <div className="relative w-full max-w-[230px] rounded-2xl border border-white/25 bg-white/10 p-3.5 shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover/img:scale-105">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30">
                <SiFlutter className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-bold text-white">{name}</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
              <SiSupabase className="h-2.5 w-2.5" />
              Synced
            </span>
          </div>

          <div className="space-y-2">
            <div className="rounded-xl bg-white/12 p-2.5 ring-1 ring-white/15">
              <p className="text-[11px] font-bold text-amber-200">
                Clean Architecture Notes
              </p>
              <p className="mt-0.5 line-clamp-1 text-[10px] text-white/70">
                Feature-first modules with Provider &amp; RLS...
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/8 p-2 ring-1 ring-white/10">
                <p className="text-[10px] font-semibold text-white/90">
                  Media Vault
                </p>
                <p className="mt-0.5 text-[9px] text-emerald-300">
                  Supabase Storage
                </p>
              </div>
              <div className="rounded-xl bg-white/8 p-2 ring-1 ring-white/10">
                <p className="text-[10px] font-semibold text-white/90">
                  Quick Ideas
                </p>
                <p className="mt-0.5 text-[9px] text-sky-300">
                  3 pinned notes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* Default / Portfolio Preview Mockup */
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-4">
      <img
        src={bgScreen}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center brightness-90"
      />
      <div className="absolute inset-0 bg-slate-950/35" />

      {/* Mini Liquid Glass Browser Window */}
      <div className="relative w-full max-w-[270px] rounded-2xl border border-white/30 bg-slate-950/45 p-3.5 shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover/img:scale-105">
        <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-white/75">
            <HiOutlineCommandLine className="h-3 w-3 text-amber-300" />
            Portfolio UI
          </span>
        </div>

        <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-200/90">
          Personal Portfolio
        </p>
        <p className="mt-0.5 font-display text-sm font-extrabold text-white">
          Khuy Lyrothanak
        </p>
        <p className="mt-1 text-[10px] text-white/75">
          Projects • Technical Skills • Background
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-semibold text-sky-200 ring-1 ring-white/20">
            <SiReact className="h-2.5 w-2.5" />
            React JS
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-semibold text-cyan-200 ring-1 ring-white/20">
            <SiTailwindcss className="h-2.5 w-2.5" />
            Tailwind
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsCard({ items = [] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
      {items.map((project) => {
        const primaryHref = project.liveUrl || project.repoUrl;
        const isMobile =
          project.category?.toUpperCase() === "MOBILE APPLICATION";

        return (
          <GlassCard
            as="article"
            key={project.name}
            className="rounded-[28px] p-3.5 transition-transform duration-300 hover:-translate-y-1.5 sm:p-4"
          >
            <div className="flex h-full flex-col">
              {/* Preview Window */}
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group/img relative block h-52 overflow-hidden rounded-[20px] bg-slate-950/60 ring-1 ring-white/20 sm:h-60"
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105 ${
                      project.imagePosition || "object-center"
                    }`}
                  />
                ) : (
                  <ProjectVisualFallback
                    variant={project.previewVariant}
                    name={project.name}
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                {/* Top Left Category Pill */}
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 ring-1 ring-white/25 backdrop-blur-md">
                  {isMobile ? (
                    <HiOutlineDevicePhoneMobile className="h-3.5 w-3.5 text-sky-300" />
                  ) : (
                    <HiOutlineGlobeAlt className="h-3.5 w-3.5 text-amber-300" />
                  )}
                  {project.category}
                </span>

                {/* Top Right Badge Pill */}
                {project.badge && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-300/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-100 ring-1 ring-amber-200/35 backdrop-blur-md">
                    {project.badge}
                  </span>
                )}
              </a>

              {/* Body Content */}
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2 sm:px-3">
                {/* Tagline */}
                {project.tagline && (
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200/90">
                    {project.tagline}
                  </p>
                )}

                {/* Title */}
                <div className="mt-1 flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    {project.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {project.description}
                </p>

                {/* Key Highlights */}
                {project.highlights?.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl bg-black/20 p-3.5 ring-1 ring-white/12">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-white/80 sm:text-[13px]"
                      >
                        <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technology Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies?.map((tech) => (
                    <span
                      key={`${project.name}-${tech}`}
                      className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-100 ring-1 ring-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-4">
                  {project.liveUrl ? (
                    <>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-btn-primary flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
                      >
                        Live Preview
                        <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-btn-secondary flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
                      >
                        <FaGithub className="h-4 w-4" />
                        Source Code
                      </a>
                    </>
                  ) : (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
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
