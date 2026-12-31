import { arc, bothSides, box, cone, part, tube } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { feathers, gem, gold, whiteGold, zigzag } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { plate, type Outline } from '../../scene/items/shapes'

export const boltOutline: Outline = [[0.12, 1.3], [-0.34, 0.5], [-0.07, 0.54], [-0.16, 0], [0.36, 0.76], [0.09, 0.74]]
const enlarge = (outline: Outline, scale: number, lift: number): Outline => outline.map(([x, y]) => [x * scale, y * scale + lift])

export const uprightSpear = () =>
  assemble(
    [
      part(tube(0.075, 0.09, 1.5), '#4a5bb8', { at: [0, -0.3, 0] }),
      part(cone(0.14, 0.36, 4), gold, { at: [0, -1.2, 0], turn: [Math.PI, 0, 0] }),
      ...[-0.98, -0.5, -0.32, 0.18].map((y) => part(tube(0.13, 0.13, 0.1), gold, { at: [0, y, 0] })),
      part(cone(0.2, 0.46, 6), gold, { at: [0, 0.52, 0] }),
      ...bothSides((side) => [part(cone(0.1, 0.56, 4), gold, { at: [side * 0.3, 0.42, 0], turn: [0, 0, -side * 1] })]),
      part(plate(enlarge(boltOutline, 1.25, 0.42), 0.2, 0.05), '#ffc72e', { at: [0.05, 0, 0] }),
    ],
    [
      part(plate(enlarge(boltOutline, 0.78, 0.72), 0.3), '#fff3b0', { at: [0.05, 0, 0] }),
      ...zigzag('#ffe45c', [0.28, -0.08, 0.06], 0.6, -0.1),
      ...zigzag('#ffe45c', [-0.28, -0.7, 0.06], 0.6, 0.1),
    ],
  )

export const thunderSpear = () => {
  const spear = uprightSpear()
  spear.rotation.z = -0.7
  return assemble([], [], spear)
}

export const divineSpear = () => {
  const wings = assemble([], feathers(whiteGold, '#ffd257', 0.95))
  return assemble(
    [
      part(tube(0.09, 0.11, 1.55), whiteGold, { at: [0, -0.32, 0] }),
      ...[-0.98, -0.6, -0.2, 0.2].map((y) => part(tube(0.15, 0.15, 0.1), gold, { at: [0, y, 0] })),
      part(cone(0.2, 0.5, 6), gold, { at: [0, 0.5, 0] }),
      part(plate(enlarge(boltOutline, 1.45, 0.34), 0.24, 0.05), '#ffc72e', { at: [0.05, 0, 0] }),
      part(box(0.2, 0.2, 0.2), gold, { at: [0, 0.4, 0], turn: [0, 0, Math.PI / 4] }),
    ],
    [
      part(plate(enlarge(boltOutline, 0.95, 0.66), 0.34), '#fff6cc', { at: [0.05, 0, 0] }),
      part(gem(0.18), '#ffe45c', { at: [0, -1.3, 0], stretch: [0.9, 1.8, 0.9], glow: 1.3 }),
      part(gem(0.12), '#7fd0ff', { at: [0, 0.4, 0.14], glow: 1.4 }),
    ],
    positioned(wings, [0, 0.42, -0.08]),
  )
}

const stormRing = (radius: number, y: number, speed: number) => {
  const sparks = [0, 1, 2, 3].flatMap((index) => zigzag('#ffe45c', [Math.sin(index * 1.57) * radius, 0, Math.cos(index * 1.57) * radius], 0.34, 0.4))
  const band = assemble([], [part(arc(radius, 0.028, Math.PI * 2, 14), '#9fdcff', { turn: [Math.PI / 2, 0, 0], glow: 1.1 }), ...sparks])
  band.position.y = y
  return spinning(band, speed)
}

export const heavenpiercer = () => {
  const spear = assemble([], [], divineSpear(), stormRing(0.42, -0.38, 0.4), stormRing(0.32, -0.92, -0.5))
  spear.rotation.z = -0.62
  return assemble([], [], spear)
}
