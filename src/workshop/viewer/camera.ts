import { PerspectiveCamera, Vector3, type Box3 } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { readStored, store } from '../shared/store'

export type CameraPlace = { position: number[]; target: number[] }

const studioView = 36
const gameView = 48
const gameOffset = new Vector3(0, 27, 18)
const studioDirection = new Vector3(0.35, 0.4, 1).normalize()

export const createCamera = (surface: HTMLElement) => {
  const camera = new PerspectiveCamera(studioView, 1, 0.1, 600)
  const controls = new OrbitControls(camera, surface)
  let isGameAngle = false

  const place = (): CameraPlace => ({ position: camera.position.toArray(), target: controls.target.toArray() })

  const moveTo = ({ position, target }: CameraPlace) => {
    camera.position.fromArray(position)
    controls.target.fromArray(target)
    controls.update()
  }

  const frame = (bounds: Box3, radius?: number) => {
    const size = bounds.getSize(new Vector3())
    const centre = bounds.getCenter(new Vector3())
    const reach = radius ?? size.length() / 2
    const distance = (reach / Math.sin((studioView * Math.PI) / 360)) * 0.95
    const offset = isGameAngle ? gameOffset : studioDirection.clone().multiplyScalar(distance)
    moveTo({ position: centre.clone().add(offset).toArray(), target: centre.toArray() })
  }

  const setGameAngle = (wanted: boolean, bounds: Box3, radius?: number) => {
    if (wanted === isGameAngle) return
    if (wanted) store('studioCamera', place())
    isGameAngle = wanted
    camera.fov = wanted ? gameView : studioView
    camera.updateProjectionMatrix()
    const saved = readStored<CameraPlace | null>('studioCamera', null)
    if (!wanted && saved) moveTo(saved)
    else frame(bounds, radius)
  }

  const restoreAngle = (wanted: boolean) => {
    isGameAngle = wanted
    camera.fov = wanted ? gameView : studioView
    camera.updateProjectionMatrix()
  }

  controls.addEventListener('change', () => store('camera', place()))
  return { camera, controls, frame, moveTo, setGameAngle, restoreAngle }
}
