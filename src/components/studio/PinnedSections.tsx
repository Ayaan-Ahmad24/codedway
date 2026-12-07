import { type CSSProperties, Fragment } from 'react'

import { NeonLines } from './NeonLines'

/** Words wrapped in [brackets] get the lime highlight sweep. */
function parseManifesto(text: string) {
  let key = false
  return text.split(' ').map((raw) => {
    const opens = raw.startsWith('[')
    const closes = /\][,.;:!?]?$/.test(raw)
    if (opens) key = true
    const word = raw.replace('[', '').replace(']', '')
    const result = { key, word }
    if (closes) key = false
    return result
  })
}

/**
 * A pinned statement whose words light up one by one as the visitor scrolls
 * through it. Without scroll timelines (or with reduced motion) it is simply
 * the paragraph, fully legible.
 */
export function ManifestoSection({ text }: { text: string }) {
  const words = parseManifesto(text)

  return (
    <section aria-labelledby="manifesto-title" className="manifesto tone-light">
      <div className="manifesto__pin">
        <div className="studio-container">
          <h2 className="visually-hidden" id="manifesto-title">
            How we work with clients
          </h2>
          <p className="manifesto__text">
            {words.map(({ key, word }, index) => (
              <Fragment key={`${word}-${index}`}>
                <span
                  className={key ? 'manifesto__word manifesto__word--key' : 'manifesto__word'}
                  style={{ '--w': index / words.length } as CSSProperties}
                >
                  {word}
                </span>{' '}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

/**
 * The section pins while its cards travel sideways, driven by the vertical
 * scroll. Without scroll timelines the cards are an ordinary swipeable row.
 */
export function WeekSection({
  items,
  lede,
  title,
}: {
  items: readonly { day: string; title: string; text: string }[]
  lede: string
  title: string
}) {
  return (
    <section aria-labelledby="week-title" className="hscroll tone-dark" id="week">
      <div className="hscroll__pin neon-host">
        <NeonLines />
        <div className="studio-container hscroll__head">
          <h2 className="studio-title" id="week-title">
            {title}
          </h2>
          <p className="studio-lede">{lede}</p>
        </div>
        <ol aria-labelledby="week-title" className="hscroll__track" tabIndex={0}>
          {items.map((item, index) => (
            <li className="week-card" key={item.title}>
              <span className="week-card__index">{String(index + 1).padStart(2, '0')}</span>
              <p className="week-card__day">{item.day}</p>
              <h3 className="week-card__title">{item.title}</h3>
              <p className="week-card__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
