
/**
 * A lime band of oversized words that slide in opposite directions as the
 * band crosses the screen. Decorative: it repeats the services above, so it is
 * hidden from assistive tech. Static where scroll timelines are unsupported.
 */
export function KineticBand({ rows: source }: { rows: readonly (readonly string[])[] }) {
  // Each row repeats so the band stays full while it slides.
  const rows = source.map((words) => [...words, ...words])
  return (
    <div aria-hidden="true" className="kinetic">
      {rows.map((words, row) => (
        <div className={`kinetic__row kinetic__row--${row === 0 ? 'left' : 'right'}`} key={row}>
          {words.map((word, index) => (
            <span className={index % 2 ? 'kinetic__word kinetic__word--outline' : 'kinetic__word'} key={`${word}-${index}`}>
              {word}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
