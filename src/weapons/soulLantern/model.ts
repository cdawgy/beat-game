import { arc, ball, bothSides, box, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gem, gold, orbit, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { curvedBlade, limb, plate } from '../../scene/items/shapes'
import { goldenSpirit, soulSpirit, spirit } from '../boneFlute/spirit'

type LanternLook = { iron: string; trim: string }

const corners = [0, 1, 2, 3, 4, 5].map((index) => (index / 6) * Math.PI * 2 + Math.PI / 6)

export const soulFlame = (size: number) => [
  part(ball(size * 0.46), '#3fe0b4', { stretch: [1, 1.05, 1] }),
  part(cone(size * 0.42, size * 1.15, 6), '#3fe0b4', { at: [0, size * 0.6, 0] }),
  part(ball(size * 0.3), '#d6fff2', { at: [0, -size * 0.02, size * 0.2] }),
  part(cone(size * 0.22, size * 0.62, 5), '#d6fff2', { at: [0, size * 0.36, size * 0.2] }),
  ...bothSides((side) => [part(box(size * 0.11, size * 0.18, size * 0.1), '#0f3b36', { at: [side * size * 0.14, size * 0.02, size * 0.48] })]),
]

export const lantern = ({ iron, trim }: LanternLook) =>
  assemble(
    [
      part(tube(0.52, 0.62, 0.18, 6), iron, { at: [0, -0.78, 0] }),
      part(tube(0.44, 0.44, 0.1, 6), trim, { at: [0, -0.65, 0] }),
      ...corners.map((angle) => part(tube(0.04, 0.04, 1.05, 4), iron, { at: [Math.sin(angle) * 0.46, -0.14, Math.cos(angle) * 0.46] })),
      part(tube(0.5, 0.56, 0.12, 6), trim, { at: [0, 0.4, 0] }),
      part(cone(0.62, 0.48, 6), iron, { at: [0, 0.68, 0] }),
      part(ball(0.1), trim, { at: [0, 0.94, 0] }),
      part(arc(0.2, 0.05, Math.PI * 2, 10), trim, { at: [0, 1.2, 0] }),
      ...bothSides((side) => [part(cone(0.07, 0.28, 4), trim, { at: [side * 0.58, 0.5, 0], turn: [0, 0, -side * 0.9] })]),
    ],
    soulFlame(0.66).map((flame) => flame.translate(0, -0.3, 0)),
  )

export const soulLantern = () => assemble([], [], lantern({ iron: '#6a6fa0', trim: gold }), positioned(spirit(0.36, soulSpirit), [0.86, 0.35, 0.1], 0.36, [0, 0, -0.5]), positioned(spirit(0.28, soulSpirit, -1), [-0.86, -0.05, 0.1], 0.28, [0, 0, 0.5]))

export const scytheBlade = (size: number, metal: string, light: string) => ({
  metal: part(plate(curvedBlade(size, 0.25, 2.75, [0.34, 0.36, 0.33, 0.27, 0.19, 0.1, 0].map((width) => width * size)), size * 0.12, size * 0.03), metal),
  light: part(plate(curvedBlade(size * 1.06, 0.3, 2.8, [0.07, 0.09, 0.09, 0.08, 0.07, 0.05, 0].map((width) => width * size)), size * 0.08), light, { glow: 1.15 }),
})

export const reapersLight = () => {
  const blade = scytheBlade(1.05, whiteGold, '#7dffd6')
  const place: Triple = [-0.28, 0.42, -0.12]
  const pole: Triple[] = [[0.86, -1.5, -0.12], [0.8, -0.3, -0.12], [0.7, 0.85, -0.12]]
  const souls = orbit(3, 0.95, () => [], 0.18, -0.3)
  souls.children.forEach((perch, index) => perch.add(spirit(0.3, index ? soulSpirit : goldenSpirit)))
  return assemble(
    [blade.metal.translate(...place), part(limb(pole, [0.08, 0.075, 0.07], 6, 4), gold), part(ball(0.15), whiteGold, { at: [0.86, -1.5, -0.12] }), part(tube(0.12, 0.12, 0.3), gold, { at: [0.71, 0.72, -0.12] })],
    [blade.light.translate(...place), part(gem(0.13), '#7dffd6', { at: [0.71, 0.74, 0.04], glow: 1.3 })],
    positioned(lantern({ iron: whiteGold, trim: gold }), [-0.12, -0.42, 0.1], 0.78),
    souls,
  )
}
