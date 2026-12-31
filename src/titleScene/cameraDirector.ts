import { MathUtils, PerspectiveCamera, Vector2, Vector3 } from 'three'
import { plainsLevel } from './composition'
import { riverCentre } from './terrainShape'
import type { View } from './views'

const glideRate = 2.3
const parallaxRate = 3
const diveSeconds = 1.6
const stillDiveSeconds = 0.7
const landingDepth = -88

export const createCameraDirector = (isStill: () => boolean, first: View) => {
  const camera = new PerspectiveCamera(first.fieldOfView, 1, 0.5, 1200)
  const position = first.position.clone()
  const target = first.target.clone()
  const shift = first.shift.clone()
  let fieldOfView = first.fieldOfView
  let heroFacing = first.heroFacing
  let sway = first.sway
  const pointer = new Vector2()
  const leaning = new Vector2()
  const size = new Vector2(1, 1)
  const lookAt = new Vector3()
  const control = new Vector3()
  const landing = new Vector3()
  const horizon = new Vector3()
  let dive: { seconds: number; done: () => void } | undefined

  const followPointer = ({ clientX, clientY }: PointerEvent) => pointer.set((clientX / innerWidth) * 2 - 1, (clientY / innerHeight) * 2 - 1)
  addEventListener('pointermove', followPointer)

  const glide = (view: View, share: number) => {
    position.lerp(view.position, share)
    target.lerp(view.target, share)
    shift.lerp(view.shift, share)
    fieldOfView += (view.fieldOfView - fieldOfView) * share
    heroFacing += (view.heroFacing - heroFacing) * share
    sway += (view.sway - sway) * share
  }

  const drift = (elapsed: number, seconds: number) => {
    camera.position.copy(position)
    lookAt.copy(target)
    if (isStill()) return
    leaning.lerp(pointer, 1 - Math.exp(-parallaxRate * seconds))
    camera.position.x += (Math.sin(elapsed * 0.13) * 0.45 + leaning.x * 0.6) * sway
    camera.position.y += (Math.sin(elapsed * 0.19) * 0.18 - leaning.y * 0.3) * sway
    camera.position.z += Math.sin(elapsed * 0.09) * 0.35 * sway
  }

  const plunge = (share: number) => {
    const eased = MathUtils.smoothstep(share, 0, 0.95)
    landing.set(riverCentre(landingDepth) + 3, plainsLevel + 3.5, landingDepth)
    control.copy(position).add(horizon.set(-4, 7, -20))
    camera.position.lerp(control, eased).lerp(control.lerp(landing, eased), eased)
    horizon.set(riverCentre(-190), plainsLevel, -190)
    lookAt.lerp(horizon, MathUtils.smoothstep(share, 0, 0.75))
    camera.fov += eased * 7
  }

  return {
    camera,
    heroFacing: () => heroFacing,
    fit(width: number, height: number) {
      size.set(width, height)
    },
    snap(view: View) {
      glide(view, 1)
    },
    dive() {
      return new Promise<void>((done) => {
        dive?.done()
        dive = { seconds: 0, done }
      })
    },
    surface() {
      dive?.done()
      dive = undefined
    },
    update(view: View, elapsed: number, seconds: number) {
      glide(view, isStill() ? 1 : 1 - Math.exp(-glideRate * seconds))
      drift(elapsed, seconds)
      camera.fov = fieldOfView
      let cover = 0
      if (dive) {
        dive.seconds += seconds
        const share = Math.min(1, dive.seconds / (isStill() ? stillDiveSeconds : diveSeconds))
        if (!isStill()) plunge(share)
        cover = MathUtils.smoothstep(share, isStill() ? 0 : 0.66, 1)
        if (share >= 1) dive.done()
      }
      camera.lookAt(lookAt)
      const calm = dive ? 1 - Math.min(1, dive.seconds) : 1
      camera.aspect = size.x / size.y
      camera.setViewOffset(size.x, size.y, -shift.x * size.x * calm, shift.y * size.y * calm, size.x, size.y)
      return cover
    },
    dispose() {
      removeEventListener('pointermove', followPointer)
      dive?.done()
    },
  }
}
