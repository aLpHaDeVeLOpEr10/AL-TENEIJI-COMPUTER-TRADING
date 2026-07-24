interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className ?? ""}`}>
      {/* Monogram badge */}
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[13px] bg-accent-gradient shadow-[0_8px_22px_-8px_rgba(21,101,216,0.75)] ring-1 ring-white/20">
        {/* Top sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"
        />
        {/* Inner hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-[9px] ring-1 ring-white/15"
        />

        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="relative h-6 w-6"
          aria-hidden="true"
        >
          {/* "A" monogram */}
          <path
            d="M9 31 L20 9 L31 31"
            stroke="white"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 22.5 H25.5"
            stroke="white"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Apex connection node */}
          <circle cx="20" cy="9" r="2.4" fill="#0F172A" />
        </svg>
      </span>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold leading-none tracking-[0.02em] text-white">
          AL&nbsp;TENEIJI
        </span>
        <span className="mt-1.5 flex items-center gap-1.5">
          <span className="h-px w-3 bg-cyan/70" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-slate-300">
            Computer Trading
          </span>
        </span>
      </span>
    </div>
  );
}
