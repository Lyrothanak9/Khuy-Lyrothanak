import { useEffect, useState } from "react";
import { HiBars3, HiCommandLine, HiXMark } from "react-icons/hi2";
import { IoSparklesOutline } from "react-icons/io5";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0.05,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div
          className={`liquid-pill flex items-center justify-between rounded-full px-3.5 transition-all duration-300 sm:px-5 ${
            scrolled ? "py-2.5" : "py-3"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-2.5 rounded-full focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-amber-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:scale-105">
              <HiCommandLine className="h-5 w-5" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              Khuy Lyrothanak
            </span>
          </a>

          {/* Desktop Capsule Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full bg-black/20 p-1 ring-1 ring-white/15 md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-white/22 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_4px_12px_rgba(0,0,0,0.2)]"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="liquid-btn-primary hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wide md:inline-flex"
            >
              <IoSparklesOutline className="h-3.5 w-3.5 text-amber-600" />
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/25 transition-all duration-200 hover:bg-white/20 active:scale-95 md:hidden"
            >
              {menuOpen ? (
                <HiXMark className="h-5 w-5" />
              ) : (
                <HiBars3 className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Floating Liquid Glass Drawer */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
            menuOpen
              ? "mt-2.5 max-h-96 opacity-100 translate-y-0"
              : "pointer-events-none mt-0 max-h-0 opacity-0 -translate-y-2"
          }`}
        >
          <div className="liquid-glass rounded-3xl p-3">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-white/20 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
                    )}
                  </a>
                );
              })}
              <div className="mt-2 border-t border-white/15 pt-2.5">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="liquid-btn-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold"
                >
                  <IoSparklesOutline className="h-4 w-4 text-amber-600" />
                  Let&apos;s Discuss Your Project
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
