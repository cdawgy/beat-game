import { arc, bothSides, cone, part, tube, type Triple } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const char = '#7a7088'
const charDark = '#342e40'
const soot = '#1a1624'
const ashBark = '#aa9a9c'
const barkPale = '#d0c4bc'
const hide = '#847a92'
const root = '#98807a'
const ember = '#ff9a3c'
const spark = '#ffd080'
const mint = '#a8ffb8'

const emberBeetle = () => [
  rock(0.34, char, [0, 0.42, -0.14], [1, 0.75, 1.2]),
  block([0.05, 0.05, 0.68], ember, [0, 0.68, -0.14], [0, 0, 0], 2.6),
  ...[-0.16, 0.16].map((x) => orb(0.07, ember, [x, 0.62, -0.2], [1, 0.6, 1], 2.4)),
  orb(0.19, ashBark, [0, 0.36, 0.28]),
  ...eyes(spark, 0.09, 0.45, 0.43, 0.08, 3),
  spike([0, 0.46, 0.38], [0, 0.84, 0.7], 0.07, barkPale),
  ...bothSides((side) =>
    [-0.3, -0.05, 0.2].flatMap((z) => [
      limb(mirror(side, [0.2, 0.34, z]), mirror(side, [0.5, 0.46, z * 1.4]), 0.04, 0.035, ashBark),
      limb(mirror(side, [0.5, 0.46, z * 1.4]), mirror(side, [0.62, 0.03, z * 1.7]), 0.035, 0.025, ashBark),
    ]),
  ),
]

const husk = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.16, 0.85, 0]), mirror(side, [0.3, 0.04, 0.05]), 0.11, 0.07, ashBark),
    limb(mirror(side, [0.3, 0.04, 0.05]), mirror(side, [0.46, 0.02, 0.36]), 0.06, 0.02, ashBark),
    block([0.17, 0.8, 0.34], ashBark, mirror(side, [0.29, 1.25, 0]), [0, 0, -side * 0.14]),
    limb(mirror(side, [0.36, 1.55, 0]), mirror(side, [0.68, 1.05, 0.15]), 0.09, 0.06, root),
    limb(mirror(side, [0.68, 1.05, 0.15]), mirror(side, [0.66, 0.5, 0.45]), 0.06, 0.03, root),
    spike(mirror(side, [0.3, 1.65, -0.05]), mirror(side, [0.62, 2.1, -0.15]), 0.1, barkPale),
  ]),
  block([0.5, 0.2, 0.34], ashBark, [0, 0.9, 0]),
  block([0.62, 0.22, 0.34], barkPale, [0, 1.66, 0]),
  block([0.44, 0.62, 0.08], soot, [0, 1.28, -0.13]),
  orb(0.15, ember, [0, 1.25, 0.02], [1, 1.2, 0.8], 2.8),
  part(tube(0.24, 0.2, 0.44, 7), barkPale, { at: [0, 2, 0.02] }),
  ...eyes(ember, 0.1, 2.05, 0.23, 0.09, 3),
  block([0.16, 0.08, 0.05], soot, [0, 1.89, 0.23]),
  ...[[-0.14, 2.5, -0.1], [0.1, 2.62, 0], [0.2, 2.42, -0.08]].map(([x, y, z]) => spike([x * 0.5, 2.18, z * 0.3], [x, y, z], 0.07, root)),
]

const burntRhino = () => [
  rock(0.8, char, [0, 1.05, -0.5], [0.95, 0.85, 1.25]),
  rock(0.76, hide, [0, 1.15, 0.4], [1.05, 0.95, 0.9]),
  rock(0.46, hide, [0, 0.95, 1.2], [0.95, 0.85, 1]),
  block([0.5, 0.38, 0.6], hide, [0, 0.72, 1.62], [0.3, 0, 0]),
  spike([0, 0.8, 1.85], [0, 1.75, 2.35], 0.2, barkPale),
  spike([0, 1.1, 1.55], [0, 1.65, 1.75], 0.13, barkPale),
  ...eyes(ember, 0.32, 1.1, 1.52, 0.11, 3.2),
  ...[[0, 1.82, 0.4, 0.3], [-0.18, 1.72, -0.35, -0.4], [0.2, 1.64, -0.8, 0.5]].map(([x, y, z, turn]) => block([0.08, 0.06, 0.6], ember, [x, y, z], [0, turn, 0], 2.6)),
  ...bothSides((side) => [
    block([0.06, 0.45, 0.07], ember, mirror(side, [0.76, 1.1, -0.45]), [0.5, 0, 0], 2.4),
    spike(mirror(side, [0.26, 1.3, 1.05]), mirror(side, [0.5, 1.72, 0.92]), 0.12, hide),
    ...[0.5, -0.9].flatMap((z) => [
      part(tube(0.24, 0.2, 0.75, 6), charDark, { at: [side * 0.52, 0.4, z] }),
      rock(0.17, ashBark, mirror(side, [0.52, 0.1, z + 0.16]), [1.2, 0.7, 1]),
    ]),
  ]),
  limb([0, 1.2, -1.45], [0, 0.55, -1.85], 0.09, 0.04, hide),
  spike([0, 0.55, -1.85], [0, 0.25, -1.95], 0.11, ember, 1.8),
]

const seedSpitter = () => [
  limb([0, 0.55, -0.15], [0.1, 1.05, -0.3], 0.1, 0.09, root),
  limb([0.1, 1.05, -0.3], [0, 1.45, 0], 0.09, 0.09, root),
  ...ringOf(5, (angle) => limb([0, 0.6, -0.15], [Math.sin(angle) * 0.42, 0.03, -0.15 + Math.cos(angle) * 0.42], 0.06, 0.02, root)),
  orb(0.3, ashBark, [0, 1.55, 0.02]),
  ...ringOf(6, (angle, index) => spike([Math.sin(angle) * 0.2, 1.55 + Math.cos(angle) * 0.2, 0.18], [Math.sin(angle) * 0.62, 1.55 + Math.cos(angle) * 0.62, 0.42], 0.13, index % 2 ? barkPale : ashBark)),
  orb(0.17, soot, [0, 1.55, 0.26], [1, 1, 0.5]),
  orb(0.11, mint, [0, 1.55, 0.38], [1, 1, 1], 3),
  ...eyes(ember, 0.15, 1.83, 0.26, 0.08, 3),
  ...bothSides((side) => [
    sheet([mirror(side, [0.18, 1.4, -0.1]), mirror(side, [0.6, 1.8, 0.15]), mirror(side, [1.35, 1.62, -0.15]), mirror(side, [1.05, 1.45, -0.55]), mirror(side, [0.6, 1.25, -0.75])], ashBark),
    limb(mirror(side, [0.18, 1.4, -0.15]), mirror(side, [1.25, 1.55, -0.35]), 0.025, 0.01, barkPale),
  ]),
]

const rootGiant = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.45, 1.8, 0]), mirror(side, [1, 0.6, 0.2]), 0.42, 0.3, root),
    ...[-0.5, 0, 0.55].map((spread) => spike(mirror(side, [1, 0.6, 0.2]), mirror(side, [1.3 + Math.abs(spread) * 0.4, 0.02, 0.3 + spread * 1.5]), 0.24, ashBark)),
    rock(0.6, ashBark, mirror(side, [1.15, 3.05, -0.05])),
    limb(mirror(side, [1.2, 3, 0]), mirror(side, [2.15, 2.1, 0.5]), 0.36, 0.28, root),
    limb(mirror(side, [2.15, 2.1, 0.5]), mirror(side, [2.1, 0.75, 1.4]), 0.28, 0.38, ashBark),
    ...[-0.35, 0, 0.35].map((spread) => spike(mirror(side, [2.1, 0.75, 1.4]), mirror(side, [2.1 + spread * 1.3, 0.05, 2.15]), 0.17, barkPale)),
    limb(mirror(side, [1.2, 3.4, -0.2]), mirror(side, [1.75, 4.35, -0.5]), 0.16, 0.08, ashBark),
    spike(mirror(side, [1.6, 4.1, -0.45]), mirror(side, [2.3, 4.45, -0.35]), 0.09, barkPale),
  ]),
  part(tube(0.95, 0.6, 1.9, 7), root, { at: [0, 2.4, 0], stretch: [1, 1, 0.8] }),
  ...[-0.6, 0, 0.6].map((x) => limb([x * 0.5, 1.4, 0.45], [x, 3.3, 0.68 - Math.abs(x) * 0.3], 0.14, 0.11, ashBark)),
  orb(0.34, ember, [0, 2.35, 0.66], [1, 1.2, 0.6], 2.6),
  rock(0.55, barkPale, [0, 3.65, 0.35], [1, 0.9, 0.9]),
  ...bothSides((side) => [orb(0.14, spark, mirror(side, [0.22, 3.75, 0.82]), [1, 0.8, 1], 3.2), limb(mirror(side, [0.2, 4, 0.2]), mirror(side, [0.65, 4.75, 0]), 0.12, 0.05, root)]),
  block([0.4, 0.12, 0.1], soot, [0, 3.36, 0.82]),
  part(arc(0.6, 0.1, Math.PI * 2, 9), charDark, { at: [0, 3.25, 0.15], turn: [Math.PI / 2, 0, 0] }),
  ...[[0, 3.3, -0.75], [-0.4, 2.5, -0.8], [0.35, 1.8, -0.65]].map(([x, y, z]) => part(cone(0.3, 0.9, 5), char, { at: [x, y, z] as Triple, turn: [-0.9, 0, x] })),
]

export const hollowTree = {
  swarmling: { build: emberBeetle, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: husk, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: burntRhino, gait: { style: 'gallop', height: 0.35 } },
  shooter: { build: seedSpitter, gait: { style: 'flutter', height: 0.3, elevation: 0.4 }, wings: { root: 0.2, floor: 1.1, strength: 0.9 } },
  crusher: { build: rootGiant, gait: { style: 'stomp', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
