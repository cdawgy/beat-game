import type { Point } from '../world/maths'

const reach = 52
const restingShare = 0.14

const createDisc = (className: string) => {
  const disc = document.createElement('div')
  disc.className = className
  return disc
}

export const createThumbStick = (stage: HTMLElement) => {
  const base = createDisc('thumb-base')
  const knob = createDisc('thumb-knob')
  base.append(knob)
  base.hidden = true
  stage.after(base)
  let pointer = -1
  let centre: Point = { x: 0, z: 0 }
  let direction: Point | null = null

  const draw = (offset: Point) => {
    base.style.translate = `${centre.x}px ${centre.z}px`
    knob.style.translate = `${offset.x}px ${offset.z}px`
  }

  const follow = ({ clientX, clientY }: PointerEvent) => {
    const offset = { x: clientX - centre.x, z: clientY - centre.z }
    const distance = Math.hypot(offset.x, offset.z)
    if (distance > reach) {
      const excess = 1 - reach / distance
      centre = { x: centre.x + offset.x * excess, z: centre.z + offset.z * excess }
      offset.x *= reach / distance
      offset.z *= reach / distance
    }
    const push = { x: offset.x / reach, z: offset.z / reach }
    direction = Math.hypot(push.x, push.z) < restingShare ? { x: 0, z: 0 } : push
    draw(offset)
  }

  const release = () => {
    pointer = -1
    direction = null
    base.hidden = true
  }

  return {
    press(event: PointerEvent) {
      if (pointer >= 0) return
      pointer = event.pointerId
      centre = { x: event.clientX, z: event.clientY }
      direction = { x: 0, z: 0 }
      base.hidden = false
      draw({ x: 0, z: 0 })
    },
    move(event: PointerEvent) {
      if (event.pointerId === pointer) follow(event)
    },
    lift(event: PointerEvent) {
      if (event.pointerId === pointer) release()
    },
    release,
    direction: () => direction,
  }
}
