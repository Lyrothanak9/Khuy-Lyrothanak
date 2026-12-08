export default function SectionHeader({ badge, title, subtitle }) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-100/90 liquid-pill">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]" />
        {badge}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-3xl md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 max-w-xl text-sm text-white/70 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        <div className="hidden h-px flex-1 sm:ml-6 sm:block bg-gradient-to-r from-white/35 via-amber-200/20 to-transparent" />
      </div>
    </div>
  );
}
