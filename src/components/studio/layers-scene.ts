import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

import { type LayerKind, paintLayer, readPalette } from './layers-art'

export const LAYER_KINDS: readonly LayerKind[] = ['plan', 'design', 'code', 'ship']

const W = 3.2
const H = 2
const DEPTH = 0.07

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => value * value * (3 - 2 * value)
/** Eased 0..1 progress of `p` through the window [from, to]. */
const span = (p: number, from: number, to: number) => smooth(clamp01((p - from) / (to - from)))
const mix = MathUtils.lerp
const fract = (value: number) => value - Math.floor(value)

/** A rounded neon frame, drawn once: lime stroke with a soft bloom. */
function glowFrame(lime: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 420
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.strokeStyle = lime
    ctx.shadowColor = lime
    for (const [width, blur] of [[10, 40], [5, 18], [2.5, 4]] as const) {
      ctx.lineWidth = width
      ctx.shadowBlur = blur
      ctx.beginPath()
      ctx.roundRect(40, 40, 560, 340, 30)
      ctx.stroke()
    }
  }
  return canvas
}

/** A soft round glow for light particles and the halo behind the stack. */
function glowDot(lime: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, lime)
    gradient.addColorStop(1, 'transparent')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
  }
  return canvas
}

export interface LayersScene {
  /** Draw one frame. `p` is scroll progress 0..1; `active` the layer in focus, or -1. */
  render(p: number, active: number, pointerX: number, pointerY: number, time?: number): void
  resize(width: number, height: number): void
  /** Screen positions for the layer labels, in CSS pixels, with an opacity. */
  labels(): { x: number; y: number; opacity: number }[]
  dispose(): void
}

export function createLayersScene(canvas: HTMLCanvasElement): LayersScene {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, canvas, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.outputColorSpace = SRGBColorSpace

  const palette = readPalette()
  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = environment

  const camera = new PerspectiveCamera(32, 1, 0.1, 100)
  const key = new DirectionalLight(0xffffff, 1.6)
  key.position.set(3, 5, 7)
  scene.add(key)
  const rim = new DirectionalLight(new Color(palette.lime), 2.4)
  rim.position.set(-5, -3, -2)
  scene.add(rim)

  const tilt = new Group()
  scene.add(tilt)

  const body = new RoundedBoxGeometry(W, H, DEPTH, 6, 0.12)
  const face = new PlaneGeometry(W - 0.1, H - 0.1)
  const bodyMaterial = new MeshPhysicalMaterial({
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    color: new Color(palette.nightRaised),
    metalness: 0.4,
    roughness: 0.3,
  })

  const layers = LAYER_KINDS.map((kind) => {
    const texture = new CanvasTexture(paintLayer(kind, palette))
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
    const material = new MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true })
    const group = new Group()
    group.add(new Mesh(body, bodyMaterial))
    const screen = new Mesh(face, material)
    screen.position.z = DEPTH / 2 + 0.003
    group.add(screen)
    tilt.add(group)
    return { focus: 0, group, material, texture }
  })

  // Neon: a frame on every layer, light lines joining the stack's corners,
  // pulses running up them, a scan beam sweeping through, a halo behind.
  const frameTexture = new CanvasTexture(glowFrame(palette.lime))
  frameTexture.colorSpace = SRGBColorSpace
  const dotTexture = new CanvasTexture(glowDot(palette.lime))
  dotTexture.colorSpace = SRGBColorSpace
  const frameGeometry = new PlaneGeometry((W * 640) / 560, (H * 420) / 340)
  const neon = { blending: AdditiveBlending, depthWrite: false, toneMapped: false, transparent: true } as const

  const frames = layers.map((layer) => {
    const material = new MeshBasicMaterial({ ...neon, map: frameTexture, opacity: 0 })
    const mesh = new Mesh(frameGeometry, material)
    mesh.position.z = DEPTH / 2 + 0.006
    layer.group.add(mesh)
    return material
  })

  const scanMaterial = new MeshBasicMaterial({ ...neon, map: frameTexture, opacity: 0 })
  const scan = new Mesh(frameGeometry, scanMaterial)
  tilt.add(scan)

  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([cx = 0, cy = 0]) => new Vector3(cx * (W / 2 - 0.14), cy * (H / 2 - 0.14), 0))
  const wirePositions = new Float32Array(corners.length * 6)
  const wireGeometry = new BufferGeometry()
  wireGeometry.setAttribute('position', new BufferAttribute(wirePositions, 3))
  const wireMaterial = new LineBasicMaterial({ ...neon, color: new Color(palette.lime), opacity: 0 })
  tilt.add(new LineSegments(wireGeometry, wireMaterial))

  const packetMaterial = new SpriteMaterial({ ...neon, map: dotTexture, opacity: 0 })
  const packets = corners.map(() => {
    const sprite = new Sprite(packetMaterial)
    sprite.scale.setScalar(0.22)
    tilt.add(sprite)
    return sprite
  })

  const haloMaterial = new SpriteMaterial({ ...neon, map: dotTexture, opacity: 0.16 })
  const halo = new Sprite(haloMaterial)
  halo.position.set(0, -0.2, -2.4)
  halo.scale.set(10, 6.5, 1)
  scene.add(halo)

  const bottom = new Vector3()
  const top = new Vector3()

  let width = 1
  let height = 1
  let portrait = false
  const anchor = new Vector3()
  let labelOpacity = 0
  let rowWeight = 0
  let focused = -1

  const resize = (w: number, h: number) => {
    width = w
    height = h
    portrait = w / h < 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Keep about 6.4 units of width in view, whatever the screen shape.
    const fit = (portrait ? 3.9 : 6.4) / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.aspect)
    camera.position.set(0, 0, Math.max(portrait ? 5.5 : 8.4, fit))
    camera.updateProjectionMatrix()
  }

  const render = (p: number, active: number, pointerX: number, pointerY: number, time = 0) => {
    const tTilt = span(p, 0.02, 0.2)
    const tExplode = span(p, 0.1, 0.28)
    const tRow = span(p, 0.68, 0.82)
    const tFinal = span(p, 0.86, 0.98)
    const spin = clamp01((p - 0.2) / 0.48) * 0.4
    rowWeight = tRow * (1 - tFinal)
    focused = active
    labelOpacity = tExplode * (1 - tFinal)

    // The whole stack: front-on, laid back to three-quarters, upright again for the row, front-on to finish.
    const rx = mix(mix(mix(0.1, -1.0, tTilt), 0, tRow), 0.06, tFinal)
    const ry = mix(mix(mix(-0.32, 0, tTilt), 0, tRow), -0.26, tFinal)
    const rz = mix(mix(mix(0, 0.55 + spin, tTilt), 0, tRow), 0, tFinal)
    tilt.rotation.set(rx + pointerY * 0.06, ry + pointerX * 0.1, rz)
    tilt.position.y = mix(0, -0.15, tTilt * (1 - tRow))

    const rowScale = portrait ? 0.5 : 0.42
    layers.forEach((layer, index) => {
      layer.focus += ((active === index ? 1 : 0) - layer.focus) * 0.12
      const stacked = index * (DEPTH + 0.025)
      const exploded = (index - 1.5) * 0.72
      const rowX = portrait ? ((index % 2) - 0.5) * 1.8 : (index - 1.5) * 1.72
      const rowY = portrait ? (0.5 - Math.floor(index / 2)) * 1.45 : 0

      const x = mix(mix(layer.focus * 0.5 * tExplode, rowX, tRow), 0, tFinal)
      const y = mix(mix(0, rowY, tRow), 0, tFinal)
      const z = mix(mix(mix(stacked, exploded, tExplode), 0, tRow), stacked, tFinal)
      layer.group.position.set(x, y, z)
      layer.group.scale.setScalar(mix(mix(1, rowScale, tRow), 1, tFinal))

      const dimmed = active >= 0 && active !== index ? 0.35 : 1
      layer.material.opacity = mix(1, dimmed, tExplode * (1 - tRow))
    })

    // Neon strength: lit while the layers are apart, a quiet frame when whole.
    const apart = tExplode * (1 - tRow)
    layers.forEach((layer, index) => {
      const base = mix(index === 3 ? 0.35 : 0, 0.28, apart)
      frames[index]!.opacity = Math.min(1, base + layer.focus * 0.75 * apart + rowWeight * 0.35)
    })

    wireMaterial.opacity = apart * 0.55
    packetMaterial.opacity = apart
    const first = layers[0]!.group
    const last = layers[layers.length - 1]!.group
    corners.forEach((corner, k) => {
      bottom.copy(corner).multiplyScalar(first.scale.x).add(first.position)
      top.copy(corner).multiplyScalar(last.scale.x).add(last.position)
      wirePositions.set([bottom.x, bottom.y, bottom.z, top.x, top.y, top.z], k * 6)
      packets[k]!.position.lerpVectors(bottom, top, fract(time * 0.32 + k * 0.25))
    })
    wireGeometry.attributes.position!.needsUpdate = true

    const sweep = fract(time * 0.2)
    scan.position.set(first.position.x, first.position.y, mix(first.position.z, last.position.z, sweep))
    scan.scale.setScalar(first.scale.x * 1.02)
    scanMaterial.opacity = Math.sin(sweep * Math.PI) * apart * 0.85

    haloMaterial.opacity = 0.12 + apart * 0.14 + Math.sin(time * 0.8) * 0.03

    renderer.render(scene, camera)
  }

  const labels = () =>
    layers.map((layer, index) => {
      // Beside each layer while laid back; under it once they line up.
      const side = portrait ? { x: W / 2 - 0.6, y: H / 2 + 0.25 } : { x: W / 2 + 0.25, y: 0 }
      anchor.set(mix(side.x, 0, rowWeight), mix(side.y, -H / 2 - 0.3, rowWeight), 0)
      layer.group.localToWorld(anchor)
      anchor.project(camera)
      // On narrow screens only the layer in focus is named while laid back.
      const named = !portrait || rowWeight > 0.5 || focused === index
      return {
        opacity: named ? labelOpacity : 0,
        x: (anchor.x * 0.5 + 0.5) * width,
        y: (-anchor.y * 0.5 + 0.5) * height,
      }
    })

  const dispose = () => {
    layers.forEach((layer) => {
      layer.texture.dispose()
      layer.material.dispose()
    })
    frames.forEach((material) => material.dispose())
    ;[frameTexture, dotTexture, frameGeometry, wireGeometry, wireMaterial, packetMaterial, haloMaterial, scanMaterial].forEach(
      (resource) => resource.dispose(),
    )
    body.dispose()
    face.dispose()
    bodyMaterial.dispose()
    environment.dispose()
    pmrem.dispose()
    renderer.dispose()
  }

  return { dispose, labels, render, resize }
}
