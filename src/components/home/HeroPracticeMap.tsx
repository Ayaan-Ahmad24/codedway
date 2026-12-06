const disciplines = [
  { index: '01', label: 'Product direction' },
  { index: '02', label: 'Experience design' },
  { index: '03', label: 'Software engineering' },
] as const

export function HeroPracticeMap() {
  return (
    <figure className="hero-map-enter hero-practice-map relative overflow-hidden border border-ui-border bg-ui-surface">
      <div className="relative grid min-h-[11.25rem] md:grid-cols-3 lg:min-h-[26rem]">
        <div aria-hidden="true" className="absolute bottom-8 left-[2.35rem] top-8 w-px bg-ui-border md:hidden" />
        {disciplines.map((discipline, index) => (
          <div
            className="relative flex min-h-[3.75rem] items-center gap-4 border-b border-ui-border px-5 py-3 pl-[4.6rem] last:border-b-0 md:min-h-0 md:block md:border-b-0 md:border-r md:px-6 md:py-7 md:last:border-r-0"
            key={discipline.label}
          >
            <span
              aria-hidden="true"
              className={`hero-map-node hero-map-node-${index + 1} absolute left-[2.02rem] top-1/2 size-3 -translate-y-1/2 rounded-full bg-brand-lime md:hidden`}
            />
            <span className="font-body text-[0.68rem] font-semibold tracking-[0.18em] text-ui-muted">
              {discipline.index}
            </span>
            <p className="max-w-40 font-heading text-lg font-semibold leading-tight tracking-[-0.03em] text-ui-text md:mt-5 md:max-w-36 md:text-xl">
              {discipline.label}
            </p>
          </div>
        ))}

        <svg
          aria-hidden="true"
          className="absolute inset-x-5 bottom-12 hidden h-48 w-[calc(100%-2.5rem)] md:block"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 600 180"
        >
          <path className="hero-map-guide" d="M30 64h100c70 0 56 54 132 54h76c70 0 54-54 132-54h100" />
          <path className="hero-map-route" d="M30 64h100c70 0 56 54 132 54h76c70 0 54-54 132-54h100" pathLength="1" />
          <circle className="hero-map-node hero-map-node-1" cx="30" cy="64" r="7" />
          <circle className="hero-map-node hero-map-node-2" cx="300" cy="118" r="7" />
          <circle className="hero-map-node hero-map-node-3" cx="570" cy="64" r="7" />
        </svg>
      </div>

      <figcaption className="border-t border-ui-border px-5 py-4 font-body text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ui-muted md:px-6">
        One connected practice.
      </figcaption>
    </figure>
  )
}
