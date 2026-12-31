import { DirectionalLight, Fog, HemisphereLight, Scene } from 'three'
import { createCameraDirector } from './cameraDirector'
import { disposeScene } from './disposeScene'
import type { Costume } from './heroPortrait'
import { createRenderRig } from './renderRig'
import { createScenery } from './scenery'
import { viewOf, type Place } from './views'
import { createMenuShade, createWarmVeil } from './warmVeil'

export type { Place } from './views'

export type TitleComfort = { isStill: () => boolean; flashStrength: () => number }
export type TitleMoment = { elapsed: number; seconds: number; barPosition: number; energy: number }

const createLights = () => {
  const skyLight = new HemisphereLight('#8674f0', '#2e1c24', 1.05)
  const moonlight = new DirectionalLight('#b8c6ff', 2.7)
  moonlight.position.set(0.15, 0.55, -1)
  const duskLight = new DirectionalLight('#ff7a4e', 1.7)
  duskLight.position.set(-1, 0.34, 0.15)
  return [skyLight, moonlight, duskLight]
}

export const createTitleScene = (canvas: HTMLCanvasElement, { isStill, flashStrength }: TitleComfort) => {
  const scene = new Scene()
  scene.fog = new Fog('#5a2c66', 55, 520)
  const scenery = createScenery(isStill)
  const veil = createWarmVeil()
  const shade = createMenuShade()
  scene.add(scenery.group, shade.mesh, veil.mesh, ...createLights())

  let aspect = 16 / 9
  let place: Place = 'main'
  const currentView = () => viewOf(place, aspect, scenery.moonPlace)
  scenery.arrange(aspect)
  const director = createCameraDirector(isStill, currentView())
  const rig = createRenderRig(canvas, scene, director.camera)

  const resize = () => {
    const width = canvas.clientWidth || innerWidth
    const height = canvas.clientHeight || innerHeight
    aspect = width / height
    scenery.arrange(aspect)
    shade.arrange(aspect)
    director.fit(width, height)
    scenery.fit(rig.fit(width, height))
    director.snap(currentView())
  }
  resize()

  return {
    render({ elapsed, seconds, barPosition, energy }: TitleMoment) {
      const beat = Math.exp(-((barPosition * 4) % 1) * 5) * flashStrength()
      veil.cover(director.update(currentView(), elapsed, seconds))
      scenery.update({ elapsed, seconds, barPosition, beat }, energy, director.heroFacing())
      rig.bloom.strength = 0.3 + energy * 0.14 + beat * 0.14
      rig.draw(seconds)
    },
    dress(costume: Costume) {
      scenery.hero.dress(costume)
    },
    setFocus(next: Place) {
      place = next
      director.surface()
    },
    diveInto: () => director.dive(),
    resize,
    dispose() {
      director.dispose()
      disposeScene(scene)
      rig.dispose()
    },
  }
}
