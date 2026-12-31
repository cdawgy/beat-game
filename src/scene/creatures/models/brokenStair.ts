import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const stone = '#a2909c'
const paleStone = '#c9b4a4'
const darkStone = '#66586a'
const basalt = '#453a4c'
const ember = '#ff8a24'
const emberCore = '#ffc24a'
const sackcloth = '#8a6a4a'
const cord = '#d8b06a'
const crowBlack = '#2a2436'
const crowSheen = '#4a3f66'

const pebbleImp = () => [
  rock(0.42, stone, [0, 0.55, 0], [1.1, 0.95, 0.9]),
  ...eyes(emberCore, 0.16, 0.62, 0.38, 0.15, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 0.82, 0]), mirror(side, [0.52, 1.3, -0.12]), 0.16, ember, 1.4),
    block([0.18, 0.26, 0.26], darkStone, mirror(side, [0.22, 0.13, 0.02])),
  ]),
]

const stonePilgrim = () => [
  part(cone(0.66, 1.25, 6), sackcloth, { at: [0, 0.68, 0] }),
  band(0.5, 0.07, cord, [0, 0.62, 0]),
  rock(0.46, stone, [0, 1.35, 0], [1.15, 0.85, 0.95]),
  rock(0.34, paleStone, [0, 1.88, 0.08]),
  part(cone(0.5, 0.6, 6), basalt, { at: [0, 2.24, -0.08], turn: [-0.25, 0, 0] }),
  ...eyes(emberCore, 0.12, 1.88, 0.39, 0.11, 3),
  block([0.9, 0.24, 0.55], darkStone, [0, 1.55, -0.55], [0.15, 0, 0]),
  block([0.7, 0.24, 0.5], stone, [0, 1.8, -0.62], [0.1, 0.25, 0]),
  ...bothSides((side) => [
    limb(mirror(side, [0.42, 1.45, 0]), mirror(side, [0.72, 1.05, 0.42]), 0.14, 0.12, stone),
    block([0.24, 0.22, 0.34], darkStone, mirror(side, [0.24, 0.11, 0.12])),
  ]),
  limb([0.78, 0.1, 0.5], [0.78, 2.35, 0.5], 0.07, 0.07, '#5a3a2a'),
  rock(0.22, emberCore, [0.78, 2.5, 0.5], [1, 1.2, 1], 2.4),
  band(0.24, 0.045, basalt, [0.78, 2.3, 0.5]),
]

const rollingBoulder = () => [
  rock(1.05, stone, [0, 1.15, 0], [1.1, 1, 1.05]),
  rock(0.6, darkStone, [-0.5, 1.65, -0.45]),
  rock(0.55, paleStone, [0.6, 0.85, -0.5]),
  part(tube(1.14, 1.14, 0.16, 10), ember, { at: [0, 1.15, -0.1], turn: [0, 0, Math.PI / 2 - 0.35], stretch: [1, 1, 1], glow: 1.8 }),
  block([1.2, 0.22, 0.4], basalt, [0, 1.6, 0.92], [0.45, 0, 0]),
  ...eyes(emberCore, 0.34, 1.34, 1.08, 0.26, 3.4),
  block([0.8, 0.12, 0.16], ember, [0, 0.82, 0.98], [-0.35, 0, 0], 2.4),
  ...[-0.26, 0, 0.26].map((x) => spike([x, 0.68, 0.94], [x, 0.94, 1.06], 0.09, paleStone)),
  ...bothSides((side) => [
    spike(mirror(side, [0.8, 1.7, 0.1]), mirror(side, [1.55, 2.15, -0.15]), 0.3, darkStone, 1, 5),
    spike(mirror(side, [0.95, 0.95, -0.1]), mirror(side, [1.65, 0.8, -0.4]), 0.26, darkStone, 1, 5),
    rock(0.28, basalt, mirror(side, [0.65, 0.22, 0.5])),
  ]),
]

const gargoyleWing = (side: number) => [
  sheet([mirror(side, [0.35, 1.55, -0.2]), mirror(side, [1.25, 2.3, -0.1]), mirror(side, [2.4, 2.05, -0.4]), mirror(side, [1.85, 1.75, -0.55]), mirror(side, [1.95, 1.3, -0.85]), mirror(side, [1.25, 1.45, -0.7]), mirror(side, [1.05, 0.95, -0.85]), mirror(side, [0.4, 1.2, -0.45])], darkStone, 1),
  limb(mirror(side, [0.35, 1.6, -0.18]), mirror(side, [1.25, 2.34, -0.08]), 0.13, 0.1, paleStone),
  limb(mirror(side, [1.25, 2.34, -0.08]), mirror(side, [2.4, 2.07, -0.4]), 0.1, 0.03, paleStone),
]

const gargoyle = () => [
  rock(0.52, stone, [0, 1.15, -0.05], [1, 1.15, 0.95]),
  rock(0.4, paleStone, [0, 1.9, 0.3]),
  block([0.34, 0.2, 0.36], stone, [0, 1.76, 0.68], [0.15, 0, 0]),
  orb(0.14, ember, [0, 1.62, 0.76], [1.2, 0.8, 1], 2.8),
  ...eyes(emberCore, 0.15, 1.98, 0.66, 0.13, 3.2),
  limb([0, 0.95, -0.4], [0, 0.55, -1.1], 0.17, 0.08, stone),
  spike([0, 0.55, -1.05], [0, 0.75, -1.55], 0.14, ember, 1.6),
  ...bothSides((side) => [
    ...gargoyleWing(side),
    spike(mirror(side, [0.2, 2.15, 0.2]), mirror(side, [0.5, 2.75, -0.2]), 0.13, basalt),
    limb(mirror(side, [0.45, 1.35, 0.15]), mirror(side, [0.55, 0.7, 0.62]), 0.14, 0.11, darkStone),
    rock(0.24, darkStone, mirror(side, [0.36, 0.75, 0])),
    limb(mirror(side, [0.36, 0.7, 0.05]), mirror(side, [0.4, 0.14, 0.3]), 0.13, 0.1, stone),
  ]),
]

const flute = (at: [number, number, number], radius: number, height: number) => [
  part(tube(radius, radius * 1.06, height, 7), paleStone, { at }),
  part(tube(radius * 1.35, radius * 1.35, 0.24, 7), darkStone, { at: [at[0], at[1] + height / 2, at[2]] }),
  part(tube(radius * 1.35, radius * 1.35, 0.24, 7), darkStone, { at: [at[0], at[1] - height / 2, at[2]] }),
]

const pillarGiant = () => [
  ...bothSides((side) => [
    ...flute(mirror(side, [0.8, 1.05, 0]), 0.48, 1.85),
    ...flute(mirror(side, [2.05, 2.75, 0.2]), 0.4, 1.7),
    rock(0.68, stone, mirror(side, [2.1, 1.3, 0.45])),
    rock(0.72, darkStone, mirror(side, [1.75, 3.9, 0])),
    block([0.14, 0.9, 0.14], ember, mirror(side, [2.1, 1.3, 1.05]), [0, 0, side * 0.6], 2.4),
  ]),
  rock(0.95, darkStone, [0, 2.3, 0]),
  part(tube(1.35, 0.95, 1.5, 7), stone, { at: [0, 3.2, 0] }),
  block([3.6, 0.42, 1.7], paleStone, [0, 4.15, -0.1]),
  block([3, 0.3, 1.4], darkStone, [0, 4.48, -0.1]),
  rock(0.6, paleStone, [0, 4.15, 0.95]),
  block([0.95, 0.2, 0.3], basalt, [0, 4.45, 1.4]),
  ...eyes(emberCore, 0.22, 4.2, 1.45, 0.2, 3.4),
  ...[-0.85, 0, 0.75].map((x, index) => part(tube(0.3, 0.3, 0.7 + index * 0.28, 7), paleStone, { at: [x, 4.9 + index * 0.14, -0.35], turn: [0, 0, x * 0.14] })),
  rock(0.42, ember, [0, 3.15, 1.12], [1, 1.3, 0.55], 2.2),
  block([0.14, 1.1, 0.14], ember, [0.62, 3.25, 1.1], [0, 0, 0.7], 2.2),
  block([0.14, 0.9, 0.14], ember, [-0.66, 3, 1.05], [0, 0, -0.6], 2.2),
  ...ringOf(5, (angle) => rock(0.2, ember, [Math.sin(angle) * 1.5, 0.2, Math.cos(angle) * 1.2], [1, 0.7, 1], 1.5)),
]

const crowWing = (side: number) => [
  sheet([mirror(side, [0.22, 1, 0.1]), mirror(side, [0.85, 1.2, 0.35]), mirror(side, [1.75, 1.05, -0.15]), mirror(side, [1.3, 1, -0.25]), mirror(side, [1.4, 0.98, -0.6]), mirror(side, [0.9, 0.98, -0.45]), mirror(side, [0.85, 0.97, -0.8]), mirror(side, [0.25, 0.97, -0.4])], crowSheen),
  limb(mirror(side, [0.22, 1.02, 0.1]), mirror(side, [0.85, 1.23, 0.36]), 0.1, 0.07, crowBlack),
  spike(mirror(side, [1.2, 1.1, -0.1]), mirror(side, [1.95, 1.05, -0.4]), 0.08, ember, 1.6),
]

const ashCrow = () => [
  orb(0.34, crowBlack, [0, 0.95, -0.05], [1, 0.95, 1.5]),
  orb(0.26, crowBlack, [0, 1.2, 0.45]),
  spike([0, 1.18, 0.62], [0, 1.05, 1.12], 0.11, cord, 1.1),
  ...eyes(ember, 0.14, 1.28, 0.64, 0.11, 3.2),
  sheet([[0, 0.95, -0.4], [-0.42, 0.95, -1.15], [0, 0.95, -0.9], [0.42, 0.95, -1.15]], crowSheen),
  spike([0, 1, -0.5], [0, 1.02, -1.3], 0.1, ember, 1.5),
  ...bothSides(crowWing),
]

export const brokenStair = {
  swarmling: { build: pebbleImp, gait: { style: 'hop', height: 0.7 } },
  footman: { build: stonePilgrim, gait: { style: 'hop', height: 0.6 } },
  charger: { build: rollingBoulder, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: gargoyle, gait: { style: 'flutter', height: 0.3, elevation: 0.9 }, wings: { root: 0.45, floor: 1.2, strength: 0.8 } },
  crusher: { build: pillarGiant, gait: { style: 'stomp', height: 0.35 } },
  drifter: { build: ashCrow, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
