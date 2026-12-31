import { ACESFilmicToneMapping, Box3, DirectionalLight, Group, HemisphereLight, Mesh, OrthographicCamera, Scene, Vector3, WebGLRenderer, type Object3D } from 'three'
import { currentSettings } from '../profile/profile'
import type { Creature } from '../scene/creatures/creature'
import { sculpt } from '../scene/creatures/creature'
import { createSkins } from '../scene/creatures/skins'
import { buildItemModel } from '../scene/items/itemModels'
import { animateModel, disposeModel } from '../scene/items/model'
import type { ItemId } from '../world/arsenal'

export type Specimen = { object: Object3D; animate: (elapsed: number) => void; dispose: () => void }

type Stand = { specimen: Specimen; scene: Scene; turning: Group; startedAt: number | null }

const studioSize = 640
const snapshotSize = 160
const stillYaw = 0.6
const turnsPerSecond = 0.08
const flapsPerSecond = 1.1
const millisecondsPerFrame = 10
const halfView = 1.12

let renderer: WebGLRenderer | undefined
let skins: ReturnType<typeof createSkins> | undefined
let isAnimating = false
const stands = new Map<HTMLCanvasElement, Stand>()
const snapshots = new Map<string, string>()
const pending: { picture: HTMLImageElement; key: string; createSpecimen: () => Specimen }[] = []
const camera = new OrthographicCamera(-halfView, halfView, halfView, -halfView, 0.1, 30)
camera.position.set(0, 2.4, 8)
camera.lookAt(0, 0, 0)

const sharedRenderer = () => {
  if (renderer) return renderer
  renderer = new WebGLRenderer({ alpha: true, antialias: true })
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.setClearColor('#000000', 0)
  renderer.setSize(studioSize, studioSize, false)
  return renderer
}

export const creatureSpecimen = (creature: Creature): Specimen => {
  skins ??= createSkins()
  const { solid, ghostly, uniforms } = skins
  const geometry = sculpt(creature)
  return {
    object: new Mesh(geometry, creature.isGhostly ? ghostly : solid),
    animate: (elapsed) => (uniforms.wingLift.value = Math.sin(elapsed * flapsPerSecond * Math.PI * 2)),
    dispose: () => geometry.dispose(),
  }
}

export const itemSpecimen = (id: ItemId, isEvolved: boolean): Specimen => {
  const model = buildItemModel(id, isEvolved)
  return { object: model, animate: (elapsed) => animateModel(model, elapsed), dispose: () => disposeModel(model) }
}

const widestRadius = (object: Object3D) => {
  const point = new Vector3()
  let widest = 0
  object.updateMatrixWorld(true)
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return
    const places = child.geometry.getAttribute('position')
    for (let vertex = 0; vertex < places.count; vertex++) {
      point.fromBufferAttribute(places, vertex).applyMatrix4(child.matrixWorld)
      widest = Math.max(widest, Math.hypot(point.x, point.z))
    }
  })
  return widest
}

const fitted = (object: Object3D) => {
  const bounds = new Box3().setFromObject(object)
  const centre = bounds.getCenter(new Vector3())
  const reach = widestRadius(object)
  const scale = 1 / Math.max((bounds.max.y - bounds.min.y) / 2 + reach * 0.2, reach * 0.92)
  const holder = new Group()
  object.position.y -= centre.y
  holder.scale.setScalar(scale)
  holder.add(object)
  return holder
}

const createStand = (specimen: Specimen): Stand => {
  const scene = new Scene()
  const sky = new HemisphereLight('#fff6e6', '#4a3a6a', 2.2)
  const key = new DirectionalLight('#ffffff', 2.2)
  key.position.set(-3, 4, 5)
  const rim = new DirectionalLight('#9a7cff', 2.4)
  rim.position.set(4, 2, -3)
  const turning = new Group()
  turning.rotation.y = stillYaw
  turning.add(fitted(specimen.object))
  scene.add(sky, key, rim, turning)
  return { specimen, scene, turning, startedAt: null }
}

const photograph = (canvas: HTMLCanvasElement, { scene }: Stand) => {
  const context = canvas.getContext('2d')
  const { width, height } = canvas
  if (!context || !width || !height) return
  const studio = sharedRenderer()
  const side = Math.min(width, height, studioSize)
  studio.setViewport(0, 0, side, side)
  studio.render(scene, camera)
  const shown = Math.min(width, height)
  context.clearRect(0, 0, width, height)
  context.drawImage(studio.domElement, 0, studioSize - side, side, side, (width - shown) / 2, (height - shown) / 2, shown, shown)
}

const fit = (canvas: HTMLCanvasElement) => {
  if (!canvas.clientWidth) return
  const width = Math.round(canvas.clientWidth * devicePixelRatio)
  const height = Math.round(canvas.clientHeight * devicePixelRatio)
  if (canvas.width === width && canvas.height === height) return
  canvas.width = width
  canvas.height = height
}

const drawStands = (time: number) => {
  const isStill = currentSettings().reducedMotion
  const elapsed = isStill ? 0 : time / 1000
  stands.forEach((stand, canvas) => {
    fit(canvas)
    stand.startedAt ??= elapsed
    stand.turning.rotation.y = stillYaw + (elapsed - stand.startedAt) * turnsPerSecond * Math.PI * 2
    stand.specimen.animate(elapsed)
    photograph(canvas, stand)
  })
  isAnimating = stands.size > 0
  if (isAnimating) requestAnimationFrame(drawStands)
}

export const spin = (canvas: HTMLCanvasElement, specimen: Specimen) => {
  const stand = createStand(specimen)
  stands.set(canvas, stand)
  if (!isAnimating) {
    isAnimating = true
    requestAnimationFrame(drawStands)
  }
  return () => {
    if (stands.get(canvas) !== stand) return
    stands.delete(canvas)
    specimen.dispose()
  }
}

export const snapshotOf = (key: string, createSpecimen: () => Specimen) => {
  const cached = snapshots.get(key)
  if (cached) return cached
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = snapshotSize
  const stand = createStand(createSpecimen())
  stand.specimen.animate(0)
  photograph(canvas, stand)
  stand.specimen.dispose()
  const picture = canvas.toDataURL('image/png')
  snapshots.set(key, picture)
  return picture
}

const drawPending = () => {
  const startedAt = performance.now()
  while (pending.length && performance.now() - startedAt < millisecondsPerFrame) {
    const { picture, key, createSpecimen } = pending.shift()!
    if (picture.isConnected) picture.src = snapshotOf(key, createSpecimen)
  }
  if (pending.length) requestAnimationFrame(drawPending)
}

export const snapshotSoon = (picture: HTMLImageElement, key: string, createSpecimen: () => Specimen) => {
  const cached = snapshots.get(key)
  if (cached) {
    picture.src = cached
    return
  }
  pending.push({ picture, key, createSpecimen })
  if (pending.length === 1) requestAnimationFrame(drawPending)
}
