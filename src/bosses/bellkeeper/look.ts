import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const robe = '#4c3c8c'
const robeShade = '#322664'
const robeLight = '#6c58b0'
const skin = '#8894b4'
const hollow = '#0e0a1e'
const bronze = '#e08a44'
const bronzeDark = '#94502c'
const verdigris = '#4fbfa0'
const iron = '#a8b4cc'
const bolt = '#a8e0ff'

const link = (at: Triple, turn: Triple) => part(arc(0.36, 0.11, Math.PI * 2, 6), iron, { at, turn, stretch: [0.75, 1, 1] })

const chain = (from: Triple, to: Triple, count: number) =>
  Array.from({ length: count }, (_, index) => {
    const share = index / (count - 1)
    const at = from.map((start, axis) => start + (to[axis] - start) * share) as Triple
    const slope = Math.atan2(to[1] - from[1], to[0] - from[0])
    return link(at, index % 2 ? [Math.PI / 2, 0, slope] : [0, 0, slope - Math.PI / 2])
  })

const crackLine: Triple[] = [[0.4, 10.1, -0.95], [-0.2, 9.4, -0.55], [0.35, 8.8, -0.25], [-0.3, 8, -0.05], [0.25, 7.2, 0.15]]

const bell = () => [
  part(tube(1.7, 2.3, 2.6, 10), bronze, { at: [0, 8.3, -2.3] }),
  part(tube(0.9, 1.7, 1, 10), bronze, { at: [0, 10.1, -2.3] }),
  part(tube(2.3, 3.2, 1.2, 10), bronze, { at: [0, 6.4, -2.3] }),
  part(tube(3.35, 3.35, 0.4, 10), bronzeDark, { at: [0, 5.75, -2.3] }),
  part(tube(2.34, 2.34, 0.3, 10), verdigris, { at: [0, 7, -2.3] }),
  part(tube(1.74, 1.74, 0.26, 10), verdigris, { at: [0, 9.55, -2.3] }),
  part(arc(0.65, 0.24, Math.PI * 2, 8), bronzeDark, { at: [0, 11.05, -2.3] }),
  ...crackLine.slice(1).map((to, index) => limb(crackLine[index], to, 0.17, 0.13, bolt, 2.2, 3)),
  limb([0.35, 8.8, -0.25], [1.25, 8.3, -0.55], 0.11, 0.05, bolt, 2.2, 3),
]

const arm = (side: number) => [
  rock(1.25, robeLight, mirror(side, [2.45, 5.9, 0])),
  limb(mirror(side, [2.6, 5.7, 0]), mirror(side, [3.6, 3.9, 0.5]), 0.75, 0.85, robe),
  limb(mirror(side, [3.6, 3.9, 0.5]), mirror(side, [3.5, 2.3, 1.7]), 0.55, 0.5, skin),
  part(arc(0.65, 0.2, Math.PI * 2, 8), iron, { at: mirror(side, [3.55, 2.8, 1.35]), turn: [-0.6, 0, 0] }),
  rock(0.85, skin, mirror(side, [3.5, 1.9, 1.95])),
  ...chain(mirror(side, [3.55, 2.6, 1.3]), mirror(side, [1.6, 1.2, 1.9]), 5),
]

const hood = () => [
  orb(1.35, robe, [0, 6.95, 0.55], [1.05, 1.05, 1]),
  orb(0.95, hollow, [0, 6.75, 1.3], [1, 1.05, 0.7]),
  part(cone(0.95, 2.1, 7), robe, { at: [0, 8, -0.05], turn: [-0.75, 0, 0] }),
  part(arc(1.05, 0.24, Math.PI * 1.3, 10), robeLight, { at: [0, 6.85, 1.65], turn: [-0.15, 0, -Math.PI * 0.15] }),
  ...bothSides((side) => [block([0.45, 0.22, 0.14], bolt, mirror(side, [0.4, 6.95, 2]), [0, 0, side * 0.3], 3.6)]),
  spike([0, 6.4, 1.7], [0, 4.5, 2.35], 0.7, iron, 1, 5),
]

const bellkeeper = () => [
  part(cone(3.2, 6, 9), robe, { at: [0, 3, 0] }),
  part(tube(1.5, 2.1, 1.9, 9), robeShade, { at: [0, 4.9, 0] }),
  rock(1.9, robe, [0, 5.3, -0.3], [1.35, 0.85, 0.95]),
  part(tube(2.55, 2.7, 0.45, 9), bronzeDark, { at: [0, 1.9, 0] }),
  block([1.1, 3.4, 0.16], robeLight, [0, 2.6, 2.45], [-0.4, 0, 0]),
  orb(0.55, bolt, [0, 4.25, 2.05], [1, 1.2, 0.6], 2.4),
  ...ringOf(8, (angle) => spike([Math.sin(angle) * 2.4, 1.5, Math.cos(angle) * 2.4], [Math.sin(angle) * 3.7, -0.1, Math.cos(angle) * 3.7], 0.75, robeShade)),
  ...joint('hood', hood()),
  ...joint('bell', bell()),
  ...joint('clapper', [orb(0.6, bronzeDark, [0, 5.2, -2.3])]),
  ...joint('chains', [...chain([-2.5, 6.6, 1.05], [1.8, 3.5, 2.35], 10), ...chain([2.5, 6.6, 1.05], [-1.8, 3.5, 2.35], 10)]),
  ...bothSides((side) => [...joint(sided('arm', side), arm(side)), ...joint('chains', chain(mirror(side, [2.3, 6.9, 0.4]), mirror(side, [2.7, 7.4, -1.5]), 4))]),
]

export const look: Creature = { build: bellkeeper, gait: { style: 'lumber', height: 0.3 }, burst: { colour: '#a8e0ff', glow: 1.8 }, rig }
