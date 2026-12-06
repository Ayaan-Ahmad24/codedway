'use client'

import { useEffect, useRef } from 'react'
import {
  ACESFilmicToneMapping,
  Box3,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

/** The official CW symbol from public/brand/codedway-mark.svg. */
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 120 110 57"><path d="M 71.95184,173.33124 C 70.88923,172.86841 54.1076,155.4237 53.51787,154.16891 c -0.62761,-1.33541 -0.6843,-10.05009 -0.0749,-11.50868 0.22465,-0.53764 2.8094,-3.49082 5.99135,-6.84533 8.70262,-9.17459 10.87398,-11.32789 11.83598,-11.73754 0.74344,-0.31657 3.64214,-0.37993 17.383906,-0.37993 12.239874,0 16.670884,0.0816 17.186744,0.31669 0.38228,0.17418 2.84059,2.70426 5.46291,5.6224 l 4.76787,5.3057 -19.407234,0.1323 c -14.826216,0.10106 -19.543476,0.21026 -19.984396,0.46261 -0.87907,0.50312 -11.18928,12.28172 -11.37202,12.99165 -0.0881,0.34209 0.005,0.95873 0.20599,1.37032 0.61166,1.25026 10.54605,11.65803 11.51372,12.06235 0.65203,0.27243 2.33729,0.36541 6.637118,0.36617 l 5.763185,0.001 4.830443,5.68751 4.830442,5.68752 -13.164817,-0.0103 c -10.351521,-0.008 -13.337381,-0.0855 -13.972351,-0.36209 z m 32.28877,-5.09552 c -2.61707,-3.00738 -6.06801,-6.98093 -7.668739,-8.83011 -1.600729,-1.84918 -4.696354,-5.4153 -6.879166,-7.92472 -6.041302,-6.94524 -6.090998,-7.03214 -4.774527,-8.34861 l 0.649432,-0.64943 h 6.055802 6.055801 l 1.396154,1.65365 c 2.328883,2.75839 11.183633,12.94204 12.313163,14.16108 l 1.05834,1.14221 4.45513,-4.48334 c 4.5441,-4.57288 5.16398,-5.00329 6.48328,-4.5017 0.35554,0.13518 2.56422,2.20082 4.90818,4.59032 l 4.26174,4.34454 4.0349,-4.21345 c 2.21919,-2.31739 4.03489,-4.39111 4.03489,-4.60826 0,-0.21715 -0.99791,-1.55958 -2.21759,-2.98316 -1.21968,-1.42359 -4.07789,-4.791 -6.35158,-7.48314 l -4.13398,-4.89479 5.71656,-0.0714 c 5.30385,-0.0662 5.77675,-0.0337 6.55002,0.45089 0.4584,0.28725 4.22252,3.91759 8.36472,8.06741 l 7.53128,7.54514 -0.67194,0.73522 c -1.91257,2.09267 -18.00115,19.4218 -19.03832,20.50632 l -1.20813,1.26327 h -2.23281 -2.23281 l -3.34763,-3.9026 c -1.8412,-2.14643 -3.65923,-4.19401 -4.04007,-4.55018 -0.81934,-0.76624 -0.16377,-1.32755 -5.15976,4.41789 l -3.50857,4.03489 h -2.82272 -2.82271 z"/></svg>`

function cssColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return new Color(value || fallback)
}

/**
 * The Codedway mark as a physical 3D object. It docks into any element marked
 * `data-orb-anchor` nearest the middle of the screen, sized to that slot, and
 * glides between slots as the page scrolls. Lime on dark bands, glossy
 * charcoal on light ones (`data-tone`). Decorative: aria-hidden, no pointer
 * events, nothing on the page depends on it.
 */
export function MarkObject() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, canvas, powerPreference: 'high-performance' })
    } catch {
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.outputColorSpace = SRGBColorSpace

    const scene = new Scene()
    const pmrem = new PMREMGenerator(renderer)
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = environment

    const camera = new PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 10)

    const key = new DirectionalLight(0xffffff, 2.2)
    key.position.set(4, 6, 8)
    scene.add(key)
    const rim = new DirectionalLight(cssColor('--color-lime', '#c8ff57'), 3)
    rim.position.set(-6, -2, -4)
    scene.add(rim)

    // Geometry: extrude the SVG symbol with a soft bevel, centred and unit-width.
    const svg = new SVGLoader().parse(MARK_SVG)
    const shapes = svg.paths.flatMap((path) => SVGLoader.createShapes(path))
    const geometry = new ExtrudeGeometry(shapes, {
      bevelEnabled: true,
      bevelSegments: 8,
      bevelSize: 1.4,
      bevelThickness: 2.6,
      curveSegments: 28,
      depth: 12,
    })
    geometry.computeBoundingBox()
    const box = geometry.boundingBox ?? new Box3()
    const centre = box.getCenter(new Vector3())
    geometry.translate(-centre.x, -centre.y, -centre.z)
    const width = box.max.x - box.min.x
    geometry.scale(1 / width, 1 / width, 1 / width)

    const lime = cssColor('--color-lime', '#c8ff57')
    const charcoal = cssColor('--color-charcoal', '#1d2226')
    const material = new MeshPhysicalMaterial({
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      color: lime.clone(),
      envMapIntensity: 1.25,
      metalness: 0.35,
      roughness: 0.2,
    })

    const mesh = new Mesh(geometry, material)
    mesh.scale.y = -1 // SVG space points down
    const object = new Group()
    object.add(mesh)
    scene.add(object)

    const state = {
      height: 1,
      pointerX: 0,
      pointerY: 0,
      scale: 0.001,
      tone: 0, // 0 dark band, 1 light band
      velocity: 0,
      width: 1,
      x: 0,
      y: 0,
    }
    let lastScroll = window.scrollY
    let anchors: HTMLElement[] = []
    let frame = 0
    let last = performance.now()
    let running = true

    const refreshAnchors = () => {
      anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-orb-anchor]'))
    }

    const resize = () => {
      state.width = window.innerWidth
      state.height = window.innerHeight
      renderer.setSize(state.width, state.height, false)
      camera.aspect = state.width / state.height
      camera.updateProjectionMatrix()
    }

    const worldPerPixel = () => (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z) / state.height

    // Tone of whatever band sits behind the screen's right-middle.
    const companionTone = () => {
      let band: Element | null = null
      for (const element of document.elementsFromPoint(state.width - 24, state.height / 2)) {
        band = element.closest('.tone-light, .tone-dark, .hero-studio, .kinetic')
        if (band) break
      }
      if (!band) return state.tone
      return band.classList.contains('tone-light') || band.classList.contains('kinetic') ? 1 : 0
    }

    const target = () => {
      const middle = state.height / 2
      let best: { rect: DOMRect; tone: number } | null = null
      let bestDistance = Infinity
      for (const anchor of anchors) {
        const rect = anchor.getBoundingClientRect()
        if (rect.width < 2) continue
        const distance = Math.abs(rect.top + rect.height / 2 - middle)
        if (distance < bestDistance) {
          bestDistance = distance
          best = { rect, tone: anchor.dataset.tone === 'light' ? 1 : 0 }
        }
      }
      const unit = worldPerPixel()
      if (!best || bestDistance > state.height * 0.45) {
        // No slot near: ride along the right edge as a companion, part
        // tucked off-screen, bobbing with the scroll, never gone.
        const size = MathUtils.clamp(state.width * 0.14, 88, 220)
        const bob = Math.sin(window.scrollY * 0.0016) * state.height * 0.18
        return {
          scale: size * unit,
          tone: companionTone(),
          x: (state.width / 2 - size * 0.24) * unit,
          y: -bob * unit,
        }
      }
      const { rect, tone } = best
      return {
        scale: rect.width * 0.92 * unit,
        tone,
        x: (rect.left + rect.width / 2 - state.width / 2) * unit,
        y: -(rect.top + rect.height / 2 - middle) * unit,
      }
    }

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = target()
      const ease = reduced ? 1 : 1 - Math.exp(-dt * 5.5)

      state.x += (t.x - state.x) * ease
      state.y += (t.y - state.y) * ease
      state.scale += (t.scale - state.scale) * ease
      state.tone += (t.tone - state.tone) * (reduced ? 1 : 1 - Math.exp(-dt * 3))

      const scroll = window.scrollY
      state.velocity += ((scroll - lastScroll) / Math.max(dt, 0.001) / 4000 - state.velocity) * 0.12
      lastScroll = scroll

      object.position.set(state.x, state.y, 0)
      object.scale.setScalar(Math.max(0.0001, state.scale))
      if (reduced) {
        object.rotation.set(-0.25, -0.45, 0.04)
      } else {
        // Docked, it rests at a readable three-quarter angle and sways with
        // scroll; in flight it tumbles by the distance still to travel.
        const travel = MathUtils.clamp((t.y - state.y) * 0.9, -Math.PI, Math.PI)
        object.rotation.y = -0.4 + Math.sin(scroll * 0.0021 + now * 0.0004) * 0.45 + state.pointerX * 0.3 + travel
        object.rotation.x = -0.16 + Math.sin(scroll * 0.0013) * 0.22 + state.pointerY * 0.2
        object.rotation.z = MathUtils.clamp(-state.velocity * 0.6, -0.35, 0.35)
      }

      material.color.copy(lime).lerp(charcoal, state.tone)
      material.metalness = MathUtils.lerp(0.35, 0.5, state.tone)
      material.roughness = MathUtils.lerp(0.2, 0.26, state.tone)
      rim.intensity = MathUtils.lerp(3, 1.2, state.tone)

      renderer.render(scene, camera)
    }

    const loop = (now: number) => {
      if (running && !document.hidden) render(now)
      else last = now
      frame = requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      state.pointerX = (event.clientX / state.width - 0.5) * 2
      state.pointerY = (event.clientY / state.height - 0.5) * 2
    }

    refreshAnchors()
    resize()
    // Start already docked so the first frame does not fly in from the centre.
    const first = target()
    Object.assign(state, { scale: first.scale, tone: first.tone, x: first.x, y: first.y })

    const mutation = new MutationObserver(refreshAnchors)
    mutation.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })

    canvas.dataset.ready = 'true'
    document.documentElement.dataset.mark = 'on'
    const unmark = () => {
      delete document.documentElement.dataset.mark
    }

    if (reduced) {
      // Re-render only when something moves the slots; no ambient motion.
      const still = () => render(performance.now())
      still()
      window.addEventListener('scroll', still, { passive: true })
      window.addEventListener('resize', still)
      return () => {
        window.removeEventListener('scroll', still)
        window.removeEventListener('resize', still)
        window.removeEventListener('resize', resize)
        window.removeEventListener('pointermove', onPointer)
        mutation.disconnect()
        unmark()
        geometry.dispose()
        material.dispose()
        environment.dispose()
        pmrem.dispose()
        renderer.dispose()
      }
    }

    frame = requestAnimationFrame(loop)

    const onVisibility = () => {
      running = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      mutation.disconnect()
      unmark()
      geometry.dispose()
      material.dispose()
      environment.dispose()
      pmrem.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas aria-hidden="true" className="mark-object" ref={canvasRef} />
}
