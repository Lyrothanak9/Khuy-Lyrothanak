import { HiCommandLine } from "react-icons/hi2";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGitlab } from "react-icons/si";

const footerSocials = [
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

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="liquid-glass rounded-3xl px-6 py-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-amber-200 ring-1 ring-white/25">
              <HiCommandLine className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Khuy Lyrothanak
            </span>
          </a>

          {/* Copyright */}
          <p className="text-center text-xs text-white/70 sm:text-sm">
            © 2026 Khuy Lyrothanak. All rights reserved. Designed with passion
            for code.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {footerSocials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="liquid-well flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
