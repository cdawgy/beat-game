import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const violet = '#6a2fd0'
const deepViolet = '#3a1a7c'
const night = '#1c1444'
const pale = '#ece4ff'
const lilac = '#bca4f0'
const starGold = '#ffc22a'
const dust = '#8afff0'

const foreWing: Triple[] = [[0.6, 3.2, 0.6], [2.6, 3.9, 3.4], [6, 4.6, 4], [9, 5, 2.4], [8, 4.6, 0.9], [8.4, 4.6, -0.2], [5.6, 4, -0.5], [0.7, 3.1, -0.6]]
const hindWing: Triple[] = [[0.6, 3, -0.4], [4.8, 3.7, -0.7], [6.2, 3.8, -2.6], [4.9, 3.6, -3.4], [5, 3.6, -5], [3.4, 3.2, -4.3], [2.4, 3.1, -5.6], [1.4, 3, -3.9], [0.4, 2.9, -2]]

const inset = (outline: Triple[], centre: Triple, share: number, lift: number): Triple[] =>
  outline.map(([x, y, z]) => [centre[0] + (x - centre[0]) * share, y + lift, centre[2] + (z - centre[2]) * share])

const eyeSpot = (side: number, at: Triple, size: number) => {
  const [x, y, z] = at
  return [
    orb(size, night, mirror(side, at), [1, 0.22, 1]),
    orb(size * 0.68, starGold, mirror(side, [x, y + size * 0.14, z]), [1, 0.22, 1], 1.9),
    orb(size * 0.34, night, mirror(side, [x, y + size * 0.27, z]), [1, 0.22, 1]),
  ]
}

const wing = (side: number) => {
  const flip = (outline: Triple[]) => outline.map((point) => mirror(side, point))
  return [
    ...joint(sided('forewing', side), [
    sheet(flip([[3.6, 3.9, 1.1], ...foreWing, foreWing[0]]), violet),
    sheet(flip(inset([[3.6, 3.9, 1.1], ...foreWing, foreWing[0]], [4.4, 4, 1.4], 0.72, 0.12)), pale, 1.1),
    ]),
    ...joint(sided('hindwing', side), [
    sheet(flip([[3, 3.4, -2.2], ...hindWing, hindWing[0]]), deepViolet),
    sheet(flip(inset([[3, 3.4, -2.2], ...hindWing, hindWing[0]], [2.9, 3.4, -2.3], 0.68, 0.12)), lilac, 1.1),
    orb(0.24, dust, mirror(side, [2.4, 3.1, -5.6]), [1, 1, 1], 2.4),
    ]),
    ...joint(sided('hindeye', side), eyeSpot(side, [3.6, 3.85, -2.7], 0.75)),
    ...joint(sided('forewing', side), [
    limb(mirror(side, [0.6, 3.25, 0.6]), mirror(side, [2.6, 4, 3.4]), 0.24, 0.18, night),
    limb(mirror(side, [2.6, 4, 3.4]), mirror(side, [6, 4.7, 4]), 0.18, 0.13, night),
    limb(mirror(side, [6, 4.7, 4]), mirror(side, [9, 5.05, 2.4]), 0.13, 0.05, night),
    limb(mirror(side, [0.7, 3.3, 0.2]), mirror(side, [6.4, 4.75, 2.1]), 0.1, 0.03, violet),
    orb(0.3, dust, mirror(side, [8.9, 5, 2.4]), [1, 1, 1], 2.4),
    ]),
    ...joint(sided('foreeye', side), eyeSpot(side, [5.6, 4.75, 1.8], 1.15)),
  ]
}

const antenna = (side: number) => {
  const path: Triple[] = [[0.4, 4.6, 2.2], [1.3, 6, 3.1], [2.5, 6.7, 4.2], [3.7, 6.7, 5.1]]
  return path.slice(1).flatMap((to, index) => [
    limb(mirror(side, path[index]), mirror(side, to), 0.12, 0.08, night),
    spike(mirror(side, to), mirror(side, [to[0] + 0.7, to[1] - 0.1, to[2] - 0.5]), 0.16, violet),
    spike(mirror(side, to), mirror(side, [to[0] - 0.4, to[1] + 0.2, to[2] + 0.7]), 0.16, violet),
  ])
}

const moonMoth = () => [
  orb(1.15, pale, [0, 3.2, 0.2], [1, 0.95, 1.15]),
  ...joint('abdomen', [orb(1.05, lilac, [0, 3, -1.5], [0.9, 0.85, 1.25]), orb(0.85, pale, [0, 2.8, -2.9], [0.85, 0.8, 1.2]), orb(0.55, night, [0, 2.65, -4], [0.8, 0.8, 1.3])]),
  ...joint('abdomen', [-0.9, -2.3, -3.45].map((z, index) => part(arc(0.9 - index * 0.2, 0.16, Math.PI * 2, 9), deepViolet, { at: [0, 3 - index * 0.17, z] }))),
  orb(0.9, lilac, [0, 3.55, 1.6]),
  ...ringOf(8, (angle) => spike([Math.sin(angle) * 0.75, 3.45 + Math.cos(angle) * 0.75, 1.05], [Math.sin(angle) * 1.55, 3.45 + Math.cos(angle) * 1.55, 0.5], 0.32, pale, 1.1)),
  ...bothSides((side) => [
    orb(0.45, night, mirror(side, [0.5, 3.8, 2.3])),
    block([0.24, 0.24, 0.14], dust, mirror(side, [0.56, 3.95, 2.72]), [0, 0, side * 0.5], 3.2),
    ...wing(side),
    ...joint(sided('antenna', side), antenna(side)),
    ...joint('legs', [0.6, -0.3, -1.3].map((z) => limb(mirror(side, [0.5, 2.6, z]), mirror(side, [1.6, 1, z + 0.6]), 0.16, 0.07, night))),
  ]),
  block([0.3, 0.14, 0.14], starGold, [0, 4.15, 2.35], [0, 0, Math.PI / 4], 2.6),
]

export const look: Creature = { build: moonMoth, gait: { style: 'flutter', height: 0.45, elevation: 0.7 }, wings: { root: 1.2, floor: 2, strength: 0.3 }, burst: { colour: '#c0a0ff', glow: 1.9 }, rig }
