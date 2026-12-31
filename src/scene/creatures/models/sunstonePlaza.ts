import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const turquoise = '#58e0ff'
const jade = '#40b898'
const jadeDark = '#24685c'
const gold = '#ffd23c'
const goldDeep = '#c89428'
const cream = '#f4e8c8'
const stone = '#a8a0b4'
const stoneDark = '#68607c'
const purple = '#7850a0'
const skin = '#a87058'
const ink = '#241c30'

const sunScarab = () => [
  rock(0.34, jade, [0, 0.36, -0.12], [1.05, 0.7, 1.2]),
  block([0.04, 0.05, 0.7], jadeDark, [0, 0.6, -0.12]),
  orb(0.17, turquoise, [0, 0.34, 0.32], [1.15, 0.8, 0.9], 1.3),
  ...eyes(cream, 0.11, 0.42, 0.46, 0.08, 2.6),
  orb(0.24, gold, [0, 0.72, 0.66], [1, 1, 0.55], 2.4),
  ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.2, 0.72 + Math.cos(angle) * 0.2, 0.66], [Math.sin(angle) * 0.4, 0.72 + Math.cos(angle) * 0.4, 0.66], 0.06, goldDeep, 1.8)),
  ...bothSides((side) => [-0.3, 0, 0.22].map((z) => limb(mirror(side, [0.22, 0.3, z]), mirror(side, [0.55, 0.03, z * 1.6]), 0.05, 0.03, ink))),
]

const templeMute = () => [
  ...bothSides((side) => [
    block([0.24, 0.65, 0.28], skin, mirror(side, [0.18, 0.33, 0])),
    block([0.28, 0.14, 0.38], goldDeep, mirror(side, [0.18, 0.07, 0.05])),
    limb(mirror(side, [0.42, 1.55, 0]), mirror(side, [0.62, 1.15, 0.2]), 0.13, 0.1, skin),
    block([0.34, 0.12, 0.4], gold, mirror(side, [0.42, 1.66, 0]), [0, 0, -side * 0.3], 1.2),
    block([0.2, 0.3, 0.1], turquoise, mirror(side, [0.36, 2.0, 0]), [0, 0, 0], 1.3),
  ]),
  block([0.64, 0.75, 0.36], purple, [0, 1.3, 0]),
  part(tube(0.34, 0.54, 0.4, 4), cream, { at: [0, 0.82, 0], turn: [0, Math.PI / 4, 0] }),
  block([0.18, 0.55, 0.06], turquoise, [0, 0.85, 0.36], [-0.25, 0, 0], 1.4),
  block([0.56, 0.6, 0.38], cream, [0, 1.98, 0.02]),
  ...eyes(turquoise, 0.13, 2.08, 0.23, 0.12, 3.2),
  block([0.3, 0.05, 0.04], jadeDark, [0, 1.82, 0.23]),
  block([1.15, 0.16, 0.3], gold, [0, 2.36, -0.03], [0, 0, 0], 1.3),
  ...[-2, -1, 0, 1, 2].map((step) => block([0.18, 0.55 - Math.abs(step) * 0.08, 0.1], step % 2 ? jade : turquoise, [step * 0.24, 2.66 - Math.abs(step) * 0.07, -0.08], [0, 0, -step * 0.22], 1.4)),
  limb([0.66, 0.15, 0.35], [0.66, 2.5, 0.2], 0.055, 0.05, goldDeep),
  rock(0.19, turquoise, [0.66, 2.62, 0.2], [1, 1.3, 1], 2.4),
]

const goldPeccary = () => [
  rock(0.68, goldDeep, [0, 0.92, -0.35], [0.95, 0.85, 1.55]),
  rock(0.62, goldDeep, [0, 1.02, 0.45], [1.05, 0.95, 0.95]),
  rock(0.48, gold, [0, 0.82, 1.25], [0.9, 0.85, 1.1]),
  part(tube(0.24, 0.34, 0.55, 6), gold, { at: [0, 0.68, 1.8], turn: [Math.PI / 2 + 0.2, 0, 0] }),
  part(tube(0.24, 0.24, 0.08, 6), cream, { at: [0, 0.62, 2.09], turn: [Math.PI / 2 + 0.2, 0, 0] }),
  ...eyes(turquoise, 0.27, 1.02, 1.62, 0.12, 3.2),
  ...bothSides((side) => [
    spike(mirror(side, [0.28, 0.55, 1.75]), mirror(side, [0.55, 1.05, 2]), 0.11, cream, 1.4),
    spike(mirror(side, [0.3, 1.15, 1.15]), mirror(side, [0.55, 1.6, 0.85]), 0.14, goldDeep),
    ...[0.55, -0.9].flatMap((z) => [limb(mirror(side, [0.4, 0.75, z]), mirror(side, [0.46, 0.1, z * 1.1]), 0.15, 0.1, stoneDark), block([0.2, 0.12, 0.24], ink, mirror(side, [0.46, 0.06, z * 1.1 + 0.04]))]),
    block([0.06, 0.14, 0.95], turquoise, mirror(side, [0.65, 0.98, -0.4]), [0, side * 0.06, 0], 1.5),
  ]),
  ...[1.15, 0.65, 0.15, -0.35, -0.85, -1.3].map((z, index) => spike([0, 1.35 - Math.abs(index - 2) * 0.06, z], [0, 1.98 - Math.abs(index - 2) * 0.09, z - 0.32], 0.14, index % 2 ? jade : turquoise, 1.3)),
  limb([0, 1, -1.35], [0, 1.25, -1.75], 0.07, 0.04, gold),
]

const blowpipePriest = () => [
  ...bothSides((side) => [limb(mirror(side, [0.13, 0.9, 0]), mirror(side, [0.2, 0.05, 0.02]), 0.08, 0.06, skin), block([0.15, 0.1, 0.28], goldDeep, mirror(side, [0.2, 0.05, 0.08]))]),
  part(tube(0.19, 0.36, 0.9, 6), jade, { at: [0, 1.28, 0] }),
  part(tube(0.29, 0.32, 0.1, 6), gold, { at: [0, 1.1, 0], glow: 1.3 }),
  orb(0.23, skin, [0, 1.96, 0.02]),
  ...eyes(ink, 0.09, 1.99, 0.22, 0.08, 1),
  limb([0, 1.84, 0.22], [0, 1.72, 2.1], 0.07, 0.07, cream, 1.15),
  ...[0.55, 1.2].map((z) => part(tube(0.11, 0.11, 0.12, 6), turquoise, { at: [0, 1.84 - z * 0.064, z], turn: [Math.PI / 2, 0, 0], glow: 1.8 })),
  orb(0.09, gold, [0, 1.71, 2.2], [1, 1, 1], 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.25, 1.62, 0]), mirror(side, [0.45, 1.3, 0.35]), 0.08, 0.06, skin),
    limb(mirror(side, [0.45, 1.3, 0.35]), [0, 1.78, side > 0 ? 0.95 : 0.5], 0.06, 0.05, skin),
    ...[0.2, 0.65, 1.1].map((angle, index) => sheet([mirror(side, [0.1, 2.12, -0.12]), mirror(side, [Math.cos(angle) * 0.85 - 0.1, 2.12 + Math.sin(angle) * 0.95, -0.3]), mirror(side, [Math.cos(angle) * 0.85 + 0.12, 2.0 + Math.sin(angle) * 0.85, -0.3])], index % 2 ? purple : turquoise, 1.4)),
  ]),
]

const calendarGolem = () => [
  ...bothSides((side) => [
    block([0.85, 1.35, 1], stoneDark, mirror(side, [0.75, 0.72, 0])),
    block([1.05, 0.4, 1.3], stone, mirror(side, [0.78, 0.2, 0.12])),
    block([1.15, 1.1, 1.2], stone, mirror(side, [1.75, 3.45, -0.1]), [0, 0, -side * 0.18]),
    block([0.65, 1.55, 0.75], stoneDark, mirror(side, [2.1, 2.2, 0.15]), [0, 0, side * 0.14]),
    block([1, 0.95, 1.1], stone, mirror(side, [2.22, 1.05, 0.35])),
    block([1.04, 0.18, 1.14], gold, mirror(side, [2.22, 1.5, 0.35]), [0, 0, 0], 1.3),
    block([0.5, 0.2, 0.2], turquoise, mirror(side, [1.75, 3.55, 0.54]), [0, 0, -side * 0.18], 2.2),
  ]),
  block([2.55, 2.3, 1.45], stone, [0, 2.45, -0.15]),
  part(tube(1.18, 1.18, 0.3, 12), goldDeep, { at: [0, 2.55, 0.68], turn: [Math.PI / 2, 0, 0] }),
  part(arc(0.9, 0.1, Math.PI * 2, 12), gold, { at: [0, 2.55, 0.88], glow: 1.7 }),
  part(arc(0.48, 0.09, Math.PI * 2, 10), turquoise, { at: [0, 2.55, 0.9], glow: 2 }),
  orb(0.24, gold, [0, 2.55, 0.88], [1, 1, 0.7], 2.6),
  ...ringOf(8, (angle) => block([0.2, 0.28, 0.12], cream, [Math.sin(angle) * 1.2, 2.55 + Math.cos(angle) * 1.2, 0.8], [0, 0, -angle])),
  block([1.3, 0.95, 1], stoneDark, [0, 4.1, 0.25]),
  ...eyes(turquoise, 0.32, 4.15, 0.78, 0.22, 3.2),
  block([0.75, 0.14, 0.1], ink, [0, 3.82, 0.77]),
  block([1.9, 0.3, 1.1], gold, [0, 4.72, 0.2], [0, 0, 0], 1.2),
  ...[-2, -1, 0, 1, 2].map((step) => block([0.3, 0.75 - Math.abs(step) * 0.14, 0.35], step % 2 ? jade : turquoise, [step * 0.4, 5.18 - Math.abs(step) * 0.1, 0.1], [0, 0, -step * 0.18], 1.3)),
]

export const sunstonePlaza = {
  swarmling: { build: sunScarab, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: templeMute, gait: { style: 'stomp', height: 0.3 } },
  charger: { build: goldPeccary, gait: { style: 'gallop', height: 0.35 } },
  shooter: { build: blowpipePriest, gait: { style: 'flutter', height: 0.2, elevation: 0.15 }, wings: { root: 0.25, floor: 2.1, strength: 0.4 } },
  crusher: { build: calendarGolem, gait: { style: 'stomp', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
