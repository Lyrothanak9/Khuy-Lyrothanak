import { createElement } from "react";

export default function GlassCard({
  as = "div",
  children,
  className = "",
  interactive = true,
  ...props
}) {
  const handleMouseMove = (e) => {
    if (!interactive) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--gx", `${x}px`);
    el.style.setProperty("--gy", `${y}px`);
  };

  return createElement(
    as,
    {
      onMouseMove: interactive ? handleMouseMove : undefined,
      className: `liquid-glass group/glass overflow-hidden ${className}`,
      ...props,
    },
    <>
      {/* Top curved specular edge reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />
      {/* Cursor-reactive liquid caustics sheen */}
      {interactive && (
        <span
          aria-hidden="true"
          className="liquid-sheen pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
        />
      )}
      <div className="relative z-[3] h-full">{children}</div>
    </>
  );
}
