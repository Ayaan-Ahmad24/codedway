import type { ShowcaseProject } from '@/content/sample'

/**
 * Code-drawn cover art for a project card. Deterministic from the project's
 * hue and pattern, so it renders identically on server and client and stays
 * crisp at any size. Replaced by real screenshots when the CMS provides them.
 */
export function ProjectArt({ art, label }: { art: ShowcaseProject['art']; label: string }) {
  const id = `art-${art.pattern}-${art.hue}`
  const stroke = `oklch(0.86 0.17 ${art.hue})`
  const deep = `oklch(0.24 0.05 ${art.hue})`
  const mid = `oklch(0.42 0.1 ${art.hue})`

  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      className="project-art"
      preserveAspectRatio="xMidYMid slice"
      role={label ? 'img' : undefined}
      viewBox="0 0 800 560"
    >
      <defs>
        <radialGradient cx="70%" cy="20%" id={`${id}-glow`} r="80%">
          <stop offset="0" stopColor={mid} />
          <stop offset="1" stopColor={deep} />
        </radialGradient>
      </defs>
      <rect fill={`url(#${id}-glow)`} height="560" width="800" />

      {art.pattern === 'orbit' ? (
        <g fill="none" stroke={stroke} strokeWidth="1.2">
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse
              className="project-art__spin"
              cx="430"
              cy="290"
              key={i}
              opacity={0.15 + i * 0.08}
              rx={60 + i * 38}
              ry={30 + i * 19}
              style={{ animationDuration: `${40 + i * 6}s` }}
              transform={`rotate(${-18 + i * 4} 430 290)`}
            />
          ))}
          <circle cx="430" cy="290" fill={stroke} r="10" />
        </g>
      ) : null}

      {art.pattern === 'grid' ? (
        <g fill={stroke}>
          {Array.from({ length: 12 * 8 }, (_, i) => {
            const col = i % 12
            const row = Math.floor(i / 12)
            const on = (col * 7 + row * 3) % 5 === 0
            return (
              <rect
                height="38"
                key={i}
                opacity={on ? 0.95 : 0.12}
                rx="8"
                width="38"
                x={96 + col * 52}
                y={84 + row * 52}
              />
            )
          })}
        </g>
      ) : null}

      {art.pattern === 'wave' ? (
        <g fill="none" stroke={stroke} strokeWidth="1.4">
          {Array.from({ length: 16 }, (_, i) => (
            <path
              d={`M-20 ${200 + i * 16} C 180 ${120 + i * 22}, 380 ${360 - i * 6}, 820 ${180 + i * 14}`}
              key={i}
              opacity={0.12 + (i / 16) * 0.8}
            />
          ))}
        </g>
      ) : null}

      {art.pattern === 'stack' ? (
        <g>
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              fill={i === 5 ? stroke : 'none'}
              height="150"
              key={i}
              opacity={i === 5 ? 0.9 : 0.2 + i * 0.1}
              rx="18"
              stroke={stroke}
              strokeWidth="1.4"
              width="300"
              x={230 + i * 28}
              y={330 - i * 40}
            />
          ))}
        </g>
      ) : null}
    </svg>
  )
}
