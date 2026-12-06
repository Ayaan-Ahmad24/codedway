'use client'

import { useEffect, useRef, useState } from 'react'

import { NeonLines } from './NeonLines'

const layerNames = ['Plan', 'Design', 'Code', 'Ship'] as const

const captions = [
  { title: 'Simple from the front.', text: 'One product your customers open every day.' },
  { title: 'Plan', text: 'A written scope and screen map, agreed before any work starts.' },
  { title: 'Design', text: 'Screens you can click through on your own phone in week two.' },
  { title: 'Code', text: 'Typed, tested code in a repository under your name.' },
  { title: 'Ship', text: 'Hosted, monitored and handed over with notes.' },
  { title: 'Four layers, one fixed quote.', text: 'Every layer is in the price we agree before we start.' },
] as const

/** Which caption belongs to scroll progress `p`. */
function captionFor(p: number) {
  if (p < 0.2) return 0
  if (p >= 0.66) return 5
  return 1 + Math.min(3, Math.floor(((p - 0.2) / 0.46) * 4))
}

/**
 * Apple-style product scene: the section pins while a product comes apart
 * into its four layers, names each one, lines them up and puts them back.
 * The captions are real text in the page; without script, WebGL or with
 * reduced motion they read as an ordinary list.
 */
export function LayersSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [mode, setMode] = useState<'list' | 'live' | 'still'>('list')
  const [caption, setCaption] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let cleanup = () => {}

    const start = async () => {
      const { createLayersScene } = await import('./layers-scene')
      if (disposed) return
      let scene: ReturnType<typeof createLayersScene>
      try {
        scene = createLayersScene(canvas)
      } catch {
        return
      }
      setMode(reduced ? 'still' : 'live')

      const state = { p: 0, pointerX: 0, pointerY: 0, target: 0, visible: false }
      let frame = 0
      let lastCaption = -1

      const measure = () => {
        const rect = canvas.getBoundingClientRect()
        scene.resize(Math.max(1, rect.width), Math.max(1, rect.height))
      }

      const progress = () => {
        const rect = section.getBoundingClientRect()
        const travel = rect.height - window.innerHeight
        return travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0.45
      }

      const draw = () => {
        const index = captionFor(state.p)
        if (index !== lastCaption) {
          lastCaption = index
          setCaption(index)
        }
        scene.render(
          state.p,
          index >= 1 && index <= 4 ? index - 1 : -1,
          state.pointerX,
          state.pointerY,
          reduced ? 0 : performance.now() / 1000,
        )
        scene.labels().forEach((label, i) => {
          const element = labelRefs.current[i]
          if (!element) return
          element.style.opacity = String(label.opacity)
          element.style.transform = `translate3d(${label.x}px, ${label.y}px, 0) translate(-50%, -50%)`
        })
      }

      const loop = () => {
        frame = requestAnimationFrame(loop)
        if (!state.visible || document.hidden) return
        state.target = progress()
        state.p += (state.target - state.p) * 0.09
        draw()
      }

      const onPointer = (event: PointerEvent) => {
        state.pointerX = (event.clientX / window.innerWidth - 0.5) * 2
        state.pointerY = (event.clientY / window.innerHeight - 0.5) * 2
      }

      // The stage only gets its size once the new mode has rendered, and
      // again on every resize: size the canvas whenever its box changes.
      state.p = reduced ? 0.45 : progress()
      const sizer = new ResizeObserver(() => {
        measure()
        draw()
      })
      sizer.observe(canvas)

      const observer = new IntersectionObserver(([entry]) => {
        state.visible = Boolean(entry?.isIntersecting)
      })
      observer.observe(section)
      if (!reduced) {
        window.addEventListener('pointermove', onPointer, { passive: true })
        frame = requestAnimationFrame(loop)
      }

      cleanup = () => {
        cancelAnimationFrame(frame)
        observer.disconnect()
        sizer.disconnect()
        window.removeEventListener('pointermove', onPointer)
        scene.dispose()
      }
    }

    void start()
    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <section aria-labelledby="layers-title" className="layers tone-dark"
      data-js={mode === 'list' ? undefined : mode} ref={sectionRef}>
      <div className="layers__pin neon-host">
        <NeonLines count={6} />
        <div aria-hidden="true" className="layers__stage">
          <canvas className="layers__canvas" ref={canvasRef} />
          {layerNames.map((name, index) => (
            <span
              className="layers__label"
              key={name}
              ref={(element) => {
                labelRefs.current[index] = element
              }}
            >
              {name}
            </span>
          ))}
        </div>

        <div className="studio-container layers__copy">
          <h2 className="studio-title layers__title" id="layers-title">
            What is inside a product we ship.
          </h2>
          <ol className="layers__captions">
            {captions.map((item, index) => (
              <li className="layers__caption" data-active={index === caption ? 'true' : undefined} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
