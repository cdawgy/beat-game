import { ACESFilmicToneMapping, CanvasTexture, DirectionalLight, HemisphereLight, OrthographicCamera, Scene, SRGBColorSpace, Sprite, SpriteMaterial, WebGLRenderer, type Group } from 'three'
import { appearanceOf, type ItemId } from '../../world/arsenal'
import { buildItemModel } from './itemModels'
import { animateModel, disposeModel } from './model'
import { currentSettings } from '../../profile/profile'

type Exhibit = { id: ItemId; isEvolved: boolean; scene: Scene; model: Group; cssWidth: number }

const portraitSize = 128
const stillYaw = -0.45
const halfView = 1.4
const turnsPerSecond = 0.11

let renderer: WebGLRenderer | undefined
let isAnimating = false
const camera = new OrthographicCamera(-halfView, halfView, halfView, -halfView, 0.1, 30)
camera.position.set(0, 2.2, 8)
camera.lookAt(0, 0, 0)
const exhibits = new Map<HTMLCanvasElement, Exhibit>()
const portraits = new Map<string, string>()

const sharedRenderer = () => {
  if (renderer) return renderer
  renderer = new WebGLRenderer({ alpha: true, antialias: true })
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.setClearColor('#000000', 0)
  renderer.setSize(portraitSize, portraitSize, false)
  return renderer
}

const glowTexture = (colour: string) => {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const context = canvas.getContext('2d')!
  const fade = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  fade.addColorStop(0, `${colour}aa`)
  fade.addColorStop(0.55, `${colour}44`)
  fade.addColorStop(1, `${colour}00`)
  context.fillStyle = fade
  context.fillRect(0, 0, 64, 64)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

const aura = (colour: string) => {
  const sprite = new Sprite(new SpriteMaterial({ map: glowTexture(colour), depthWrite: false, toneMapped: false }))
  sprite.position.set(0, -0.6, -2.2)
  sprite.scale.setScalar(halfView * 2)
  return sprite
}

const createExhibit = (id: ItemId, isEvolved: boolean): Exhibit => {
  const scene = new Scene()
  const sky = new HemisphereLight('#fff6e6', '#4a3a6a', 2.2)
  const key = new DirectionalLight('#ffffff', 2.4)
  key.position.set(-3, 4, 5)
  const rim = new DirectionalLight(appearanceOf(id).colour, 2)
  rim.position.set(4, 1, -3)
  const model = buildItemModel(id, isEvolved)
  model.rotation.y = stillYaw
  scene.add(sky, key, rim, model)
  if (isEvolved) scene.add(aura('#ffe9a8'))
  return { id, isEvolved, scene, model, cssWidth: 0 }
}

const discardExhibit = ({ scene, model }: Exhibit) => {
  disposeModel(model)
  scene.traverse((child) => {
    if (!(child instanceof Sprite)) return
    child.material.map?.dispose()
    child.material.dispose()
  })
}

const photograph = (canvas: HTMLCanvasElement, { scene }: Exhibit) => {
  const { width, height } = canvas
  const context = canvas.getContext('2d')
  if (!context || !width || !height) return
  const studio = sharedRenderer()
  const { width: studioWidth, height: studioHeight } = studio.domElement
  if (width > studioWidth || height > studioHeight) studio.setSize(Math.max(width, studioWidth), Math.max(height, studioHeight), false)
  const side = Math.min(width, height)
  studio.setViewport(0, 0, side, side)
  studio.render(scene, camera)
  context.clearRect(0, 0, width, height)
  context.drawImage(studio.domElement, 0, studio.domElement.height - side, side, side, (width - side) / 2, (height - side) / 2, side, side)
}

const fitCanvas = (canvas: HTMLCanvasElement, exhibit: Exhibit) => {
  if (!canvas.clientWidth) return
  exhibit.cssWidth ||= canvas.clientWidth
  const width = Math.round(canvas.clientWidth * devicePixelRatio)
  const height = Math.round(canvas.clientHeight * devicePixelRatio)
  if (canvas.width === width && canvas.height === height) return
  const shownWidth = canvas.clientWidth
  const shownHeight = canvas.clientHeight
  canvas.width = width
  canvas.height = height
  if (canvas.clientWidth === shownWidth) return
  canvas.style.width = `${shownWidth}px`
  canvas.style.height = `${shownHeight}px`
}

const drawExhibits = (time: number) => {
  const isStill = currentSettings().reducedMotion
  const elapsed = time / 1000
  exhibits.forEach((exhibit, canvas) => {
    fitCanvas(canvas, exhibit)
    exhibit.model.rotation.y = isStill ? stillYaw : stillYaw + elapsed * turnsPerSecond * Math.PI * 2
    animateModel(exhibit.model, isStill ? 0 : elapsed)
    photograph(canvas, exhibit)
  })
  isAnimating = exhibits.size > 0 && !isStill
  if (isAnimating) requestAnimationFrame(drawExhibits)
}

const startDrawing = () => {
  if (isAnimating) return
  isAnimating = true
  requestAnimationFrame(drawExhibits)
}

export const showItem = (canvas: HTMLCanvasElement, id: ItemId, isEvolved: boolean): (() => void) => {
  const previous = exhibits.get(canvas)
  if (previous) discardExhibit(previous)
  const exhibit = createExhibit(id, isEvolved)
  exhibits.set(canvas, exhibit)
  startDrawing()
  return () => {
    if (exhibits.get(canvas) !== exhibit) return
    exhibits.delete(canvas)
    discardExhibit(exhibit)
  }
}

export const portraitOf = (id: ItemId, isEvolved: boolean): string => {
  const key = `${id}:${isEvolved}`
  const cached = portraits.get(key)
  if (cached) return cached
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = portraitSize
  const exhibit = createExhibit(id, isEvolved)
  photograph(canvas, exhibit)
  discardExhibit(exhibit)
  const portrait = canvas.toDataURL('image/png')
  portraits.set(key, portrait)
  return portrait
}
