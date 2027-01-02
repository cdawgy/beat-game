import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const bark = '#8c7680'
const barkDark = '#584a5c'
const barkPale = '#bcaaa8'
const deadWood = '#d8ccc0'
const soot = '#140f1c'
const ember = '#ff9a3c'
const spark = '#ffd080'
const mint = '#a8ffb8'
const bone = '#ece4d0'
const gown = '#564a86'
const clay = '#d89868'
const locustGold = '#e0bc60'

const branch = (side: number, points: Triple[], radius: number) =>
  points.slice(1).map((point, index) => limb(mirror(side, points[index]), mirror(side, point), radius * (1 - index / points.length), radius * (1 - (index + 1) / points.length), index % 2 ? barkPale : bark, 1, 6))

const rootLeg = (side: number, tip: Triple, lift: number) => {
  const hip: Triple = [0.9, 2.4, tip[2] * 0.2]
  const knee: Triple = [tip[0] * 0.65, lift, tip[2] * 0.65]
  return [
    limb(mirror(side, hip), mirror(side, knee), 0.55, 0.36, bark),
    limb(mirror(side, knee), mirror(side, tip), 0.36, 0.14, barkDark),
    rock(0.4, barkPale, mirror(side, knee)),
    ...[-0.6, 0.6].map((spread) => spike(mirror(side, tip), mirror(side, [tip[0] + 0.65, 0.02, tip[2] + spread]), 0.14, barkDark)),
  ]
}

const face = (at: Triple, turn: number, colour: string, extras: (put: (x: number, y: number, z: number) => Triple) => ReturnType<typeof block>[]) => {
  const put = (x: number, y: number, z: number): Triple => [at[0] + x * Math.cos(turn) + z * Math.sin(turn), at[1] + y, at[2] + z * Math.cos(turn) - x * Math.sin(turn)]
  return [
    orb(0.55, colour, at, [1, 1.1, 0.7]),
    ...[-0.2, 0.2].map((x) => orb(0.11, spark, put(x, 0.12, 0.42), [1, 0.7, 1], 3)),
    ...extras(put),
  ]
}

const faces = () => [
  ...face([-1.35, 6.2, 0.75], -0.55, bone, (put) => [
    ...[-1, 1].map((side) => limb(put(side * 0.25, -0.2, 0.35), put(side * 0.55, -0.85, 0.75), 0.1, 0.03, bone)),
    limb(put(0, -0.1, 0.4), put(0, -0.9, 0.6), 0.13, 0.07, bone),
  ]),
  ...face([1.35, 6.2, 0.75], 0.55, gown, (put) => [spike(put(0, 0, 0.35), put(0, -0.45, 1.2), 0.22, locustGold), orb(0.2, bone, put(0, 0.55, 0.1), [1.6, 0.7, 1])]),
  ...face([-1.25, 3.7, 0.9], -0.4, clay, (put) => [-1, 1].map((side) => spike(put(side * 0.25, -0.3, 0.35), put(side * 0.05, -0.75, 0.6), 0.12, deadWood))),
  ...face([1.25, 3.7, 0.9], 0.4, locustGold, (put) => [-1, 1].map((side) => limb(put(side * 0.2, 0.45, 0.2), put(side * 0.65, 1, 0.35), 0.07, 0.03, locustGold))),
]

const witheredOne = () => [
  ...bothSides((side) => [
    ...joint(sided('rootFront', side), rootLeg(side, [2.9, 0.15, 2.2], 1.9)),
    ...joint(sided('rootMiddle', side), rootLeg(side, [3.8, 0.15, -0.2], 2.5)),
    ...joint(sided('rootBack', side), rootLeg(side, [2.6, 0.15, -2.5], 1.7)),
    limb(mirror(side, [0.95, 2.2, 0]), mirror(side, [1.15, 4.9, 0]), 0.75, 0.6, bark, 1, 7),
    limb(mirror(side, [1.15, 4.9, 0]), mirror(side, [0.55, 6.9, -0.1]), 0.6, 0.5, barkDark, 1, 7),
    ...joint(sided('arm', side), [
      ...branch(side, [[1.2, 5.8, 0], [2.7, 6, 0.5], [3.8, 5, 1.3], [4.3, 3.4, 2]], 0.55),
      ...[-0.4, 0, 0.45].map((spread) => spike(mirror(side, [4.3, 3.4, 2]), mirror(side, [4.5 + spread, 2.5, 2.4 + Math.abs(spread)]), 0.13, deadWood)),
    ]),
    ...joint(sided('crown', side), [
      ...branch(side, [[0.6, 7.4, -0.3], [1.7, 8.7, -0.6], [3.2, 9, -0.5], [4.3, 9.9, -0.3]], 0.45),
      ...branch(side, [[1.7, 8.7, -0.6], [1.9, 10, -0.9], [2.6, 10.8, -0.9]], 0.22),
      ...branch(side, [[0.3, 7.6, -0.5], [0.7, 9.4, -1.2], [0.4, 10.6, -1.5]], 0.3),
      spike(mirror(side, [3.2, 9, -0.5]), mirror(side, [3.8, 8, 0]), 0.12, deadWood),
    ]),
  ]),
  limb([0, 2.3, -0.55], [0, 6.9, -0.7], 0.7, 0.55, barkDark, 1, 7),
  rock(1.15, bark, [0, 2.45, 0.1], [1.25, 0.8, 0.9]),
  rock(1.1, bark, [0, 6.1, 0], [1.35, 0.8, 0.85]),
  ...joint('heart', [
  orb(1, soot, [0, 4.3, -0.15], [0.85, 1.25, 0.45]),
  part(arc(1.02, 0.2, Math.PI * 2, 12), deadWood, { at: [0, 4.3, 0.45], stretch: [0.9, 1.22, 1] }),
  part(arc(0.6, 0.07, Math.PI * 2, 10), ember, { at: [0, 4.3, 0.4], stretch: [0.9, 1.22, 1], glow: 2.6 }),
  orb(0.18, mint, [0, 4.15, 0.45], [1, 1.3, 1], 2.8),
  ]),
  ...faces(),
  ...joint('head', [
  rock(0.95, barkPale, [0, 7.55, 0.35], [1, 1.05, 0.85]),
  ...bothSides((side) => [
    orb(0.3, soot, mirror(side, [0.4, 7.7, 1.02]), [1, 0.9, 0.6]),
    orb(0.15, ember, mirror(side, [0.4, 7.7, 1.22]), [1, 1, 1], 3.4),
    block([0.75, 0.24, 0.35], barkDark, mirror(side, [0.45, 8.08, 1.05]), [0, 0, side * 0.35]),
  ]),
  block([0.7, 0.22, 0.2], soot, [0, 7.08, 1.05]),
  ...[-0.24, 0, 0.24].map((x) => spike([x, 7.22, 1.14], [x * 1.1, 6.92, 1.18], 0.08, deadWood)),
  ...[-0.3, 0.3].map((x) => part(cone(0.16, 1.1, 5), deadWood, { at: [x * 1.6, 8.65, 0.2], turn: [0, 0, -x] })),
  ]),
  ...([[2.6, 7.2, 0.9], [-3.4, 7.5, 0.3], [3.6, 7, -0.4]] as Triple[]).flatMap((at, index) => joint(sided('crown', at[0]), [rock(0.14 + (index % 2) * 0.06, ember, at, [1, 1, 1], 2.6)])),
  ...([[-2.4, 2.6, 1.6], [2.2, 1.5, 2], [0.4, 0.7, 1.7]] as Triple[]).map((at, index) => rock(0.2 - (index % 2) * 0.06, ember, at, [1, 1, 1], 2.6)),
  ...bothSides((side) => joint(sided('crown', side), [sheet([mirror(side, [2.4, 8.9, -0.5]), mirror(side, [2.75, 7.6, -0.45]), mirror(side, [3, 8.2, -0.5]), mirror(side, [3.3, 7.4, -0.45]), mirror(side, [3.45, 8.95, -0.5])], gown)])),
]

export const look: Creature = { build: witheredOne, gait: { style: 'lumber', height: 0.3 }, burst: { colour: mint, glow: 2 }, rig }
