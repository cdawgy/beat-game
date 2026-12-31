import { ACESFilmicToneMapping, GridHelper, Group, Scene, Vector2, Vector3, WebGLRenderer } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import type { Atmosphere } from '../../scene/world/atmosphere'
import type { Entry, Exhibit, StateName, Tick } from '../catalogue/types'
import { showError } from '../shared/errorBanner'
import { createCamera, type CameraPlace } from './camera'
import { createLighting } from './lighting'
import { boundsOf, describeModel } from './measure'
import { createSilhouette } from './silhouette'

export type Toggles = { autoTurn: boolean; gameAngle: boolean; animate: boolean; wireframe: boolean; bloom: boolean; silhouette: boolean }
export type ViewerSettings = { toggles: Toggles; states: Record<StateName, boolean> }

const turnsPerSecond = 0.08

export const createViewer = (canvas: HTMLCanvasElement, settings: ViewerSettings, onStats: (text: string) => void, isShown: () => boolean) => {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  renderer.toneMapping = ACESFilmicToneMapping
  const scene = new Scene()
  const turntable = new Group()
  const grid = new GridHelper(80, 40, '#8a86a8', '#56526e')
  Object.assign(grid.material, { transparent: true, opacity: 0.35 })
  const silhouette = createSilhouette()
  scene.add(turntable, grid, silhouette)
  const light = createLighting(scene)
  const view = createCamera(canvas)
  view.restoreAngle(settings.toggles.gameAngle)
  const composer = new EffectComposer(renderer)
  const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.35, 0.5, 0.8)
  composer.addPass(new RenderPass(scene, view.camera))
  composer.addPass(bloom)
  composer.addPass(new OutputPass())

  let exhibit: Exhibit | undefined
  let entry: Entry | undefined
  let tempo = 132
  let elapsed = 0
  let barPosition = 0
  let previous = performance.now()
  let lastStats = 0

  const tickOf = (seconds: number): Tick => ({
    elapsed,
    seconds,
    barPosition,
    beatPulse: settings.toggles.animate ? Math.exp(-((barPosition * 4) % 1) * 5) : 0,
    isAnimating: settings.toggles.animate,
    states: settings.states,
  })

  const applyWireframe = () =>
    turntable.traverse((child) => {
      const { material } = child as unknown as { material?: { wireframe?: boolean } | { wireframe?: boolean }[] }
      for (const each of [material].flat()) if (each && 'wireframe' in each) each.wireframe = settings.toggles.wireframe
    })

  const bounds = () => boundsOf(turntable)

  const placeSilhouette = () => {
    const box = bounds()
    const reach = box.isEmpty() ? 0 : Math.max(-box.min.x, box.max.x, box.max.z)
    silhouette.position.set(-Math.min(reach, entry?.viewRadius ?? reach) - 1, 0, 0)
  }

  const viewRadius = () => {
    const box = bounds()
    const own = entry?.viewRadius ?? box.getSize(new Vector3()).length() / 2
    const toSilhouette = settings.toggles.silhouette ? Math.abs(silhouette.position.x - box.getCenter(new Vector3()).x) * 0.95 : 0
    return Math.max(own, toSilhouette, 1.2)
  }

  const show = (next: Entry, camera: 'frame' | 'keep' | CameraPlace) => {
    if (!next.make) return
    let built: Exhibit
    try {
      built = next.make()
      built.update(tickOf(0))
    } catch (error) {
      console.warn(error)
      showError(`${next.name} could not be built, so the last good model is still shown.\n\n${(error as Error).message}\nSee ${next.sourceFile}`)
      return
    }
    if (exhibit) {
      turntable.remove(exhibit.object)
      exhibit.dispose()
    }
    exhibit = built
    entry = next
    turntable.add(built.object)
    applyWireframe()
    if (camera !== 'keep') turntable.rotation.y = 0
    placeSilhouette()
    if (camera === 'frame') view.frame(bounds(), viewRadius())
    else if (camera !== 'keep') view.moveTo(camera)
    onStats(describeModel(turntable))
  }

  const resize = () => {
    const { clientWidth, clientHeight } = canvas
    const size = renderer.getSize(new Vector2())
    if (!clientWidth || !clientHeight || (size.x === clientWidth && size.y === clientHeight)) return
    renderer.setSize(clientWidth, clientHeight, false)
    composer.setSize(clientWidth, clientHeight)
    view.camera.aspect = clientWidth / clientHeight
    view.camera.updateProjectionMatrix()
  }

  const advance = (seconds: number) => {
    const { toggles } = settings
    if (toggles.animate) {
      elapsed += seconds
      barPosition += (seconds * tempo) / 240
    }
    if (toggles.autoTurn) turntable.rotation.y += seconds * turnsPerSecond * Math.PI * 2
  }

  const draw = (time: number) => {
    requestAnimationFrame(draw)
    const seconds = Math.min(0.05, Math.max(0, time - previous) / 1000)
    previous = time
    if (!isShown()) return
    resize()
    advance(seconds)
    const tick = tickOf(settings.toggles.animate ? seconds : 0)
    exhibit?.update(tick)
    silhouette.visible = settings.toggles.silhouette
    view.controls.update()
    if (time - lastStats > 500) {
      lastStats = time
      onStats(describeModel(turntable))
    }
    bloom.strength = 0.3 + tick.beatPulse * 0.08
    if (settings.toggles.bloom) composer.render(seconds)
    else renderer.render(scene, view.camera)
  }
  requestAnimationFrame(draw)

  return {
    show,
    refreshToggles() {
      applyWireframe()
      view.setGameAngle(settings.toggles.gameAngle, bounds(), viewRadius())
    },
    setLight(atmosphere: Atmosphere, beatsPerMinute: number) {
      light(atmosphere)
      tempo = beatsPerMinute
    },
    reframe: () => view.frame(bounds(), viewRadius()),
  }
}

export type Viewer = ReturnType<typeof createViewer>
