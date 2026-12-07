'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * A slowly turning globe of lime points with two orbit rings, drawn with
 * three.js (loaded only when the hero is on screen). Leans toward the
 * pointer. One still frame for reduced motion; nothing at all without WebGL.
 */
export function HeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let disposed = false
    let cleanup = () => {}

    const start = async () => {
      const THREE = await import('three')
      if (disposed) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, canvas })
      } catch {
        return
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

      const styles = getComputedStyle(document.documentElement)
      const lime = new THREE.Color(styles.getPropertyValue('--color-lime').trim() || '#c8ff57')
      const muted = new THREE.Color(styles.getPropertyValue('--color-night-muted').trim() || '#9aa5a1')

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50)
      camera.position.set(0, 0, 6.2)
      const globe = new THREE.Group()
      scene.add(globe)

      // Even points on a sphere (Fibonacci lattice); a few lit lime, most quiet.
      const count = 1800
      const positions = new Float32Array(count * 3)
      const colours = new Float32Array(count * 3)
      const golden = Math.PI * (3 - Math.sqrt(5))
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2
        const radius = Math.sqrt(1 - y * y)
        const theta = golden * i
        positions.set([Math.cos(theta) * radius * 1.6, y * 1.6, Math.sin(theta) * radius * 1.6], i * 3)
        const colour = i % 9 === 0 ? lime : muted
        colours.set([colour.r, colour.g, colour.b], i * 3)
      }
      const pointsGeometry = new THREE.BufferGeometry()
      pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      pointsGeometry.setAttribute('color', new THREE.BufferAttribute(colours, 3))
      const pointsMaterial = new THREE.PointsMaterial({ size: 0.028, transparent: true, opacity: 0.95, vertexColors: true })
      globe.add(new THREE.Points(pointsGeometry, pointsMaterial))

      const ringMaterial = new THREE.MeshBasicMaterial({ color: lime, transparent: true, opacity: 0.55 })
      const ringGeometry = new THREE.TorusGeometry(2.15, 0.006, 8, 180)
      const ringA = new THREE.Mesh(ringGeometry, ringMaterial)
      ringA.rotation.set(1.2, 0.3, 0)
      const ringB = new THREE.Mesh(ringGeometry, ringMaterial)
      ringB.rotation.set(1.9, -0.6, 0.4)
      ringB.scale.setScalar(1.12)
      scene.add(ringA, ringB)

      // A bright satellite travelling the first ring.
      const satellite = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), new THREE.MeshBasicMaterial({ color: lime }))
      ringA.add(satellite)

      const pointer = { x: 0, y: 0 }
      let visible = true
      let frame = 0

      const resize = () => {
        const rect = canvas.getBoundingClientRect()
        renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false)
        camera.aspect = Math.max(1, rect.width) / Math.max(1, rect.height)
        camera.updateProjectionMatrix()
      }

      const draw = (time: number) => {
        globe.rotation.y = time * 0.12 + pointer.x * 0.25
        globe.rotation.x = 0.35 + pointer.y * 0.15
        ringA.rotation.z = time * 0.2
        ringB.rotation.z = -time * 0.14
        satellite.position.set(Math.cos(time * 0.9) * 2.15, Math.sin(time * 0.9) * 2.15, 0)
        renderer.render(scene, camera)
      }

      const loop = (now: number) => {
        frame = requestAnimationFrame(loop)
        if (visible && !document.hidden && !pausedRef.current) draw(now / 1000)
      }

      const onPointer = (event: PointerEvent) => {
        pointer.x += ((event.clientX / window.innerWidth - 0.5) * 2 - pointer.x) * 0.2
        pointer.y += ((event.clientY / window.innerHeight - 0.5) * 2 - pointer.y) * 0.2
      }

      const sizer = new ResizeObserver(() => {
        resize()
        draw(reduced ? 0 : performance.now() / 1000)
      })
      sizer.observe(canvas)
      const observer = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting)
      })
      observer.observe(canvas)
      canvas.dataset.ready = 'true'

      if (!reduced) {
        window.addEventListener('pointermove', onPointer, { passive: true })
        frame = requestAnimationFrame(loop)
      }

      cleanup = () => {
        cancelAnimationFrame(frame)
        sizer.disconnect()
        observer.disconnect()
        window.removeEventListener('pointermove', onPointer)
        pointsGeometry.dispose()
        pointsMaterial.dispose()
        ringGeometry.dispose()
        ringMaterial.dispose()
        renderer.dispose()
      }
    }

    void start()
    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <>
      <canvas aria-hidden="true" className="hero-visual__canvas" ref={canvasRef} />
      <button
        aria-pressed={paused}
        className="hero-visual__toggle"
        onClick={() => {
          pausedRef.current = !paused
          setPaused(!paused)
        }}
        type="button"
      >
        {paused ? 'Play globe' : 'Pause globe'}
      </button>
    </>
  )
}
