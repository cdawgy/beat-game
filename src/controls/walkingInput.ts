import type { Point } from '../world/maths'
import { createThumbStick } from './thumbStick'

const directionOfKey: Record<string, Point> = {
  KeyW: { x: 0, z: -1 }, ArrowUp: { x: 0, z: -1 },
  KeyS: { x: 0, z: 1 }, ArrowDown: { x: 0, z: 1 },
  KeyA: { x: -1, z: 0 }, ArrowLeft: { x: -1, z: 0 },
  KeyD: { x: 1, z: 0 }, ArrowRight: { x: 1, z: 0 },
}

export const createWalkingInput = (stage: HTMLElement) => {
  const heldKeys = new Set<string>()
  const thumbStick = createThumbStick(stage)
  let heldPointer: Point | null = null

  const pointerFromCentre = (event: PointerEvent): Point => {
    const reach = Math.min(innerWidth, innerHeight) * 0.25
    return { x: (event.clientX - innerWidth / 2) / reach, z: (event.clientY - innerHeight / 2) / reach }
  }
  const releaseEverything = () => {
    heldKeys.clear()
    thumbStick.release()
    heldPointer = null
  }

  addEventListener('keydown', (event) => {
    if (!(event.code in directionOfKey)) return
    event.preventDefault()
    heldKeys.add(event.code)
  })
  addEventListener('keyup', (event) => heldKeys.delete(event.code))
  addEventListener('blur', releaseEverything)
  stage.addEventListener('pointerdown', (event) => {
    stage.setPointerCapture(event.pointerId)
    if (event.pointerType === 'mouse') heldPointer = pointerFromCentre(event)
    else thumbStick.press(event)
  })
  stage.addEventListener('pointermove', (event) => {
    thumbStick.move(event)
    if (heldPointer) heldPointer = pointerFromCentre(event)
  })
  const letGo = (event: PointerEvent) => {
    heldPointer = null
    thumbStick.lift(event)
  }
  stage.addEventListener('pointerup', letGo)
  stage.addEventListener('pointercancel', letGo)

  return (): Point => {
    const direction = { ...(thumbStick.direction() ?? heldPointer ?? { x: 0, z: 0 }) }
    for (const key of heldKeys) {
      direction.x += directionOfKey[key].x
      direction.z += directionOfKey[key].z
    }
    const length = Math.hypot(direction.x, direction.z)
    return length > 1 ? { x: direction.x / length, z: direction.z / length } : direction
  }
}
