import { ball, bothSides, box, cone, membrane, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble, floating } from '../../scene/items/model'
import { gem, gold, orbit, ring, shard, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { goldenSpirit, paleSpirit, spirit } from './spirit'

const sideways: Triple = [0, 0, Math.PI / 2]
const holes = [-0.62, -0.32, -0.02, 0.28]

export const flute = (bone: string, joint: string, wrap: string, hole: string) => [
  part(tube(0.17, 0.15, 2.1, 7), bone, { turn: sideways }),
  part(tube(0.29, 0.17, 0.42, 7), bone, { at: [-1.2, 0, 0], turn: sideways }),
  part(tube(0.33, 0.33, 0.1, 7), joint, { at: [-1.42, 0, 0], turn: sideways }),
  part(tube(0.24, 0.24, 0.04, 7), hole, { at: [-1.47, 0, 0], turn: sideways }),
  part(tube(0.12, 0.17, 0.34, 7), joint, { at: [1.2, 0, 0], turn: [0, 0, -Math.PI / 2] }),
  part(box(0.16, 0.07, 0.2), hole, { at: [0.96, 0.15, 0] }),
  ...[-0.92, 0.72, 0.86].map((x) => part(tube(0.205, 0.205, 0.09, 7), wrap, { at: [x, 0, 0], turn: sideways })),
  ...holes.map((x) => part(tube(0.085, 0.085, 0.08, 6), hole, { at: [x, 0.04, 0.15], turn: [Math.PI / 2, 0, 0] })),
  part(tube(0.022, 0.022, 0.5, 4), wrap, { at: [-0.95, -0.36, 0.08], turn: [0, 0, 0.35] }),
  part(gem(0.09), wrap, { at: [-0.87, -0.62, 0.08] }),
  ...[-0.2, 0.18].map((lean) => part(membrane([[0, 0, 0], [-0.13, -0.32, 0], [0, -0.62, 0.02], [0.13, -0.32, 0]]), joint, { at: [-0.87, -0.66, 0.08], turn: [0, 0, lean] })),
]

export const skull = (bone: string, eye: string) =>
  assemble(
    [
      part(ball(0.34), bone, { at: [0, 0.1, 0], stretch: [1, 0.95, 1.05] }),
      part(box(0.34, 0.2, 0.3), bone, { at: [0, -0.2, 0.1] }),
      ...[-0.1, 0, 0.1].map((x) => part(box(0.03, 0.12, 0.03), '#3a2a30', { at: [x, -0.24, 0.26] })),
      part(cone(0.05, 0.1, 3), '#3a2a30', { at: [0, -0.05, 0.31] }),
      ...bothSides((side) => [part(ball(0.11), '#2a1d2c', { at: [side * 0.13, 0.08, 0.26] })]),
    ],
    bothSides((side) => [part(gem(0.055), eye, { at: [side * 0.13, 0.08, 0.37], glow: 1.4 })]),
  )

const hovering = (ghost: ReturnType<typeof spirit>, at: Triple, lean: number) => floating(positioned(ghost, at, ghost.scale.x, [0, 0, lean]), 0.05, at[0] * 3)

export const boneFlute = () => {
  const pipe = assemble(flute('#f1e4c2', '#dcc796', '#b2413a', '#4a2f2a'))
  pipe.rotation.z = 0.62
  pipe.position.y = -0.42
  return assemble([], [], pipe, hovering(spirit(0.62, paleSpirit), [-0.3, 0.86, 0.05], 0.2), hovering(spirit(0.44, paleSpirit, -1), [-1, 0.42, -0.1], 0.35))
}

export const danseMacabre = () => {
  const pipe = assemble(flute('#fff6de', gold, gold, '#6a3fb0'), [ring(0.24, 0.03, '#ffe9a8', [0.62, 0, 0], [0, Math.PI / 2, 0])])
  pipe.rotation.z = 0.5
  pipe.position.y = -0.7
  const jester = skull(whiteGold, '#7dffd6')
  const crown = [-2, -1, 0, 1, 2].map((side) => part(cone(0.075, 0.34 - Math.abs(side) * 0.05, 4), gold, { at: [side * 0.12, 0.46 - Math.abs(side) * 0.03, 0.06], turn: [0, 0, -side * 0.2], glow: 1.1 }))
  jester.add(assemble([], crown))
  return assemble([], [], pipe, positioned(jester, [0, 0.42, 0.18], 1.25), hovering(spirit(0.62, goldenSpirit), [-0.86, 0.36, 0.05], 0.4), hovering(spirit(0.62, paleSpirit, -1), [0.86, 0.72, 0.05], -0.4), orbit(3, 1.25, () => [shard(0.09, '#b7ffe9')], 0.16, 0.1))
}
