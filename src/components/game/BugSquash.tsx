'use client'

import { Bug } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

const ROUND_MS = 30_000
const MAX_ALIVE = 7
const BEST_KEY = 'codedway-bug-best'
const BUG_SIZE = 44

const codeLines = [
  "import { checkout } from './payments'",
  '',
  'export async function placeOrder(cart: Cart) {',
  '  const total = cart.items.reduce(sum, 0)',
  '  if (total <= 0) throw new EmptyCartError()',
  '',
  '  const order = await db.orders.create({',
  '    items: cart.items,',
  '    total,',
  "    status: 'pending',",
  '  })',
  '',
  '  await checkout(order)',
  '  return order',
  '}',
]

type Phase = 'idle' | 'playing' | 'over'

interface BugState {
  id: number
  x: number
  y: number
  heading: number
  speed: number
  squashed: boolean
}

function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}

function saveBest(value: number) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value))
  } catch {
    // Storage can be unavailable in private modes; the best score simply is not kept.
  }
}

/**
 * Bugs crawl over a code editor; squash as many as you can in 30 seconds.
 * Every bug is a real button, so it plays with a keyboard too. With reduced
 * motion the bugs appear in place instead of crawling.
 */
export function BugSquash({ compact = false }: { compact?: boolean }) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [timeLeft, setTimeLeft] = useState(ROUND_MS)
  const [bugIds, setBugIds] = useState<number[]>([])
  const [newBest, setNewBest] = useState(false)

  const boardRef = useRef<HTMLDivElement>(null)
  const bugsRef = useRef(new Map<number, BugState>())
  const nodesRef = useRef(new Map<number, HTMLButtonElement>())
  const scoreRef = useRef(0)
  const nextIdRef = useRef(1)
  const startButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setBest(readBest()))
    return () => cancelAnimationFrame(frame)
  }, [])

  const spawn = useCallback(() => {
    const board = boardRef.current
    if (!board) return
    const alive = [...bugsRef.current.values()].filter((bug) => !bug.squashed).length
    if (alive >= MAX_ALIVE) return
    const { width, height } = board.getBoundingClientRect()
    const id = nextIdRef.current++
    const edge = Math.floor(Math.random() * 4)
    const x = edge === 1 ? width - BUG_SIZE : edge === 3 ? 0 : Math.random() * (width - BUG_SIZE)
    const y = edge === 0 ? 0 : edge === 2 ? height - BUG_SIZE : Math.random() * (height - BUG_SIZE)
    bugsRef.current.set(id, {
      heading: Math.atan2(height / 2 - y, width / 2 - x) + (Math.random() - 0.5),
      id,
      speed: 55 + Math.random() * 70,
      squashed: false,
      x,
      y,
    })
    setBugIds((ids) => [...ids, id])
  }, [])

  const start = () => {
    bugsRef.current.clear()
    nodesRef.current.clear()
    scoreRef.current = 0
    setScore(0)
    setBugIds([])
    setTimeLeft(ROUND_MS)
    setNewBest(false)
    setPhase('playing')
  }

  const squash = (id: number) => {
    const bug = bugsRef.current.get(id)
    if (!bug || bug.squashed || phase !== 'playing') return
    bug.squashed = true
    scoreRef.current += 1
    setScore(scoreRef.current)
    nodesRef.current.get(id)?.setAttribute('data-squashed', 'true')
    window.setTimeout(() => {
      bugsRef.current.delete(id)
      nodesRef.current.delete(id)
      setBugIds((ids) => ids.filter((value) => value !== id))
    }, 420)
  }

  useEffect(() => {
    if (phase !== 'playing') return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let startedAt = -1
    let last = 0
    let nextSpawn = 0
    let frame = 0
    let shownSecond = Math.ceil(ROUND_MS / 1000)

    const tick = (now: number) => {
      if (startedAt < 0) {
        startedAt = now
        last = now
        nextSpawn = now + 300
      }
      const elapsed = now - startedAt
      const remaining = Math.max(0, ROUND_MS - elapsed)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (now >= nextSpawn) {
        spawn()
        nextSpawn = now + Math.max(380, 1000 - elapsed / 40)
      }

      const board = boardRef.current
      if (board) {
        const { width, height } = board.getBoundingClientRect()
        for (const bug of bugsRef.current.values()) {
          if (!bug.squashed && !still) {
            bug.heading += (Math.random() - 0.5) * 2.4 * dt
            bug.x += Math.cos(bug.heading) * bug.speed * dt
            bug.y += Math.sin(bug.heading) * bug.speed * dt
            if (bug.x < 0 || bug.x > width - BUG_SIZE) {
              bug.x = Math.min(Math.max(bug.x, 0), width - BUG_SIZE)
              bug.heading = Math.PI - bug.heading
            }
            if (bug.y < 0 || bug.y > height - BUG_SIZE) {
              bug.y = Math.min(Math.max(bug.y, 0), height - BUG_SIZE)
              bug.heading = -bug.heading
            }
          }
          const node = nodesRef.current.get(bug.id)
          if (node) {
            const angle = still ? 0 : bug.heading + Math.PI / 2
            node.style.transform = `translate3d(${bug.x}px, ${bug.y}px, 0) rotate(${angle}rad)`
          }
        }
      }

      const second = Math.ceil(remaining / 1000)
      if (second !== shownSecond) {
        shownSecond = second
        setTimeLeft(remaining)
      }
      if (remaining <= 0) {
        const final = scoreRef.current
        const previous = readBest()
        if (final > previous) saveBest(final)
        setNewBest(final > previous)
        setBest(Math.max(final, previous))
        setTimeLeft(0)
        setPhase('over')
        return
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase, spawn])

  useEffect(() => {
    if (phase === 'over') startButtonRef.current?.focus()
  }, [phase])

  const seconds = Math.ceil(timeLeft / 1000)

  return (
    <div className={compact ? 'bug-game bug-game--compact' : 'bug-game'} data-phase={phase}>
      <div className="bug-game__hud">
        <p className="bug-game__stat">
          <span>Score</span>
          <strong aria-live="off">{score}</strong>
        </p>
        <p className="bug-game__stat">
          <span>Time</span>
          <strong>{seconds}s</strong>
        </p>
        <p className="bug-game__stat">
          <span>Best</span>
          <strong>{best}</strong>
        </p>
      </div>

      <div className="bug-game__board" ref={boardRef}>
        <pre aria-hidden="true" className="bug-game__code">
          {codeLines.map((line, index) => (
            <span className="bug-game__line" key={`${index}-${line}`}>
              <span className="bug-game__ln">{index + 1}</span>
              {line}
            </span>
          ))}
        </pre>

        {phase === 'playing'
          ? bugIds.map((id) => (
              <button
                aria-label="Squash bug"
                className="bug"
                data-js="live"
                key={id}
                onClick={() => squash(id)}
                ref={(node) => {
                  if (node) nodesRef.current.set(id, node)
                }}
                type="button"
              >
                <Bug aria-hidden="true" size={26} strokeWidth={1.9} />
              </button>
            ))
          : null}

        {phase !== 'playing' ? (
          <div className="bug-game__overlay">
            {phase === 'over' ? (
              <p aria-live="polite" className="bug-game__result">
                You squashed {score} {score === 1 ? 'bug' : 'bugs'}.
                {newBest ? ' New best.' : ''}
              </p>
            ) : (
              <p className="bug-game__intro">Bugs are crawling into the checkout code. Squash as many as you can in 30 seconds.</p>
            )}
            <button className="studio-button studio-button--primary" onClick={start} ref={startButtonRef} type="button">
              {phase === 'over' ? 'Play again' : 'Start squashing'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
