import ProfileImage from "../assets/Picture.JPG";
import GlassCard from "./GlassCard";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiFlutter, SiGitlab, SiKotlin } from "react-icons/si";
import { HiOutlineLocationMarker } from "react-icons/hi";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Lyrothanak9",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ly-rothanak-501271325/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitLab",
    href: "https://gitlab.com/Lyrothanak9",
    icon: SiGitlab,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="mb-20 scroll-mt-28 sm:mb-28"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Hero Liquid Glass Panel */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <GlassCard className="rounded-[28px] p-6 sm:rounded-[34px] sm:p-9 md:p-11">
            {/* Availability Status Capsule */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/25 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Available for Opportunities
            </div>

            {/* Greeting & Display Title */}
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-200/90">
              Portfolio • Mobile &amp; Software Developer
            </p>
            <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl">
              Khuy{" "}
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent">
                Lyrothanak
              </span>
            </h1>

            {/* Subtitle & Intro */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-amber-300/18 px-3.5 py-1 text-sm font-bold text-amber-200 ring-1 ring-amber-200/30">
                Mobile Development
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-white/75 sm:text-sm">
                <HiOutlineLocationMarker className="h-4 w-4 text-amber-300" />
                Phnom Penh, Cambodia
              </span>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
              Passionate IT Engineering student crafting clean, responsive, and
              user-friendly mobile &amp; web applications that make everyday
              tasks effortless.
            </p>

            {/* Primary & Secondary Liquid Glass Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#projects"
                className="liquid-btn-primary group inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold sm:px-7"
              >
                View Projects
                <IoMdArrowRoundForward className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="liquid-btn-secondary inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold sm:px-7"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <span className="text-xs font-medium uppercase tracking-wider text-white/60">
                Connect with me
              </span>
              <div className="flex items-center gap-2.5">
                {socials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="liquid-well flex h-10 w-10 items-center justify-center rounded-full text-white/85 hover:-translate-y-0.5 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Sculpted Liquid Glass Portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
          <div className="relative w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[360px]">
            {/* Ambient halo behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[40px] bg-gradient-to-tr from-amber-400/20 via-white/10 to-sky-400/20 blur-2xl"
            />

            <GlassCard className="rounded-[30px] p-3 sm:rounded-[36px] sm:p-3.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] sm:rounded-[26px]">
                <img
                  src={ProfileImage}
                  alt="Khuy Lyrothanak"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/glass:scale-[1.03]"
                />
                {/* Soft bottom liquid vignette for contrast */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

                {/* Bottom inner glass caption */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-slate-950/45 px-3.5 py-2.5 ring-1 ring-white/25 backdrop-blur-xl">
                  <div>
                    <p className="text-xs font-bold text-white sm:text-sm">
                      Khuy Lyrothanak
                    </p>
                    <p className="text-[11px] text-white/75">
                      IT Engineering • RUPP
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-sky-300">
                    <SiFlutter className="h-4 w-4" />
                    <SiKotlin className="h-3.5 w-3.5 text-amber-300" />
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
