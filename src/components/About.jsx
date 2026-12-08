import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGitlab } from "react-icons/si";
import {
  MdContactPage,
  MdOutlineCheck,
  MdOutlineContentCopy,
  MdOutlineEmail,
  MdOutlineLocationOn,
  MdOutlinePhone,
} from "react-icons/md";
import RUPPLogo from "../assets/RUPP_logo.png";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

const focusTags = [
  "Mobile App Development",
  "Clean & Intuitive UI",
  "Cross-Platform Solutions",
  "RESTful API Integration",
];

const socialLinks = [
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

export default function About() {
  const [copied, setCopied] = useState(false);
  const email = "lyrothanakkhuy9@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <section id="about" className="mb-20 scroll-mt-28 sm:mb-28">
      <SectionHeader
        badge="About Me"
        title="Background & Education"
        subtitle="Building clean, reliable mobile and web applications with attention to detail."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bio & Education Glass Card */}
        <GlassCard className="rounded-[28px] p-6 sm:p-8 lg:col-span-7">
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <p className="text-sm leading-relaxed text-white/85 sm:text-base md:text-[17px] md:leading-relaxed">
                Hello! I&apos;m{" "}
                <span className="font-bold text-white">Khuy Lyrothanak</span>, a
                passionate IT Engineering student at the Royal University of
                Phnom Penh. I enjoy building applications and learning new
                technologies, especially in mobile app development. I like
                creating clean, simple, and user-friendly designs while
                continuously improving my development skills. My goal is to grow
                as a developer and create useful applications that make everyday
                tasks easier.
              </p>

              {/* Focus Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Education Pod */}
            <div className="liquid-well flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/90 p-2 shadow-md ring-1 ring-white/60">
                <img
                  src={RUPPLogo}
                  alt="Royal University of Phnom Penh Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="inline-block rounded-full bg-amber-300/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                  Education
                </span>
                <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
                  Information Technology Engineering
                </h3>
                <p className="text-xs text-white/75 sm:text-sm">
                  Royal University of Phnom Penh (RUPP)
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Quick Contact Glass Card */}
        <GlassCard className="rounded-[28px] p-6 sm:p-8 lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-amber-200 ring-1 ring-white/25">
                  <MdContactPage className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Quick Contact
                  </h3>
                  <p className="text-xs text-white/65">
                    Direct details &amp; profiles
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-sm">
                {/* Location */}
                <li className="liquid-well flex items-center gap-3.5 rounded-2xl px-4 py-3">
                  <MdOutlineLocationOn className="h-5 w-5 shrink-0 text-amber-300" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                      Location
                    </p>
                    <p className="truncate font-semibold text-white">
                      Phnom Penh, Cambodia
                    </p>
                  </div>
                </li>

                {/* Phone */}
                <li className="liquid-well flex items-center gap-3.5 rounded-2xl px-4 py-3">
                  <MdOutlinePhone className="h-5 w-5 shrink-0 text-amber-300" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                      Phone
                    </p>
                    <a
                      href="tel:+85510484816"
                      className="font-semibold text-white transition-colors hover:text-amber-200"
                    >
                      010 484 816
                    </a>
                  </div>
                </li>

                {/* Email */}
                <li className="liquid-well flex items-center justify-between gap-2 rounded-2xl px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <MdOutlineEmail className="h-5 w-5 shrink-0 text-amber-300" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                        Email
                      </p>
                      <a
                        href={`mailto:${email}`}
                        className="block truncate font-semibold text-white transition-colors hover:text-amber-200"
                      >
                        {email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    title="Copy email address"
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white/80 ring-1 ring-white/20 transition hover:bg-white/20 hover:text-white"
                  >
                    {copied ? (
                      <MdOutlineCheck className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <MdOutlineContentCopy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </li>
              </ul>
            </div>

            {/* Social Profiles Row */}
            <div className="border-t border-white/15 pt-4">
              <div className="grid grid-cols-3 gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-well flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold text-white/85 hover:-translate-y-0.5 hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-amber-200" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
