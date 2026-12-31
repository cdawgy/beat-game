import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ash = '#8a7c7c'
const ashDark = '#544648'
const armour = '#8c9cb4'
const armourDark = '#56627c'
const ice = '#d0ecff'
const rust = '#b4622c'
const wolf = '#a08c80'
const wolfDark = '#6a5a54'
const leather = '#9a6a44'
const wood = '#8a5c3c'
const iron = '#5c5860'
const stoneSkin = '#94807a'

const ashCrow = () => [
  orb(0.3, ash, [0, 1.15, -0.05], [0.9, 0.95, 1.5]),
  orb(0.22, ashDark, [0, 1.35, 0.42]),
  spike([0, 1.33, 0.55], [0, 1.22, 1.05], 0.12, '#e8a040'),
  ...eyes('#ff9818', 0.13, 1.42, 0.62, 0.11, 3),
  ...bothSides((side) => [
    sheet([mirror(side, [0.18, 1.25, 0.15]), mirror(side, [0.9, 1.45, 0.2]), mirror(side, [1.5, 1.3, -0.35]), mirror(side, [1.05, 1.2, -0.25]), mirror(side, [1.1, 1.1, -0.65]), mirror(side, [0.65, 1.15, -0.35]), mirror(side, [0.18, 1.1, -0.3])], ashDark),
    limb(mirror(side, [0.12, 0.95, 0]), mirror(side, [0.18, 0.55, 0.12]), 0.04, 0.03, '#e8a040'),
  ]),
  ...[-0.22, 0, 0.22].map((x) => spike([x * 0.4, 1.15, -0.4], [x, 1.1, -1.1], 0.09, ashDark)),
]

const frozenGuard = () => [
  part(tube(0.52, 0.4, 0.95, 6), armour, { at: [0, 1.4, 0] }),
  part(tube(0.42, 0.55, 0.3, 6), armourDark, { at: [0, 0.85, 0] }),
  orb(0.32, armourDark, [0, 2.15, 0]),
  part(cone(0.38, 0.5, 6), armour, { at: [0, 2.55, 0] }),
  ...eyes('#60d0ff', 0.12, 2.15, 0.31, 0.12, 3),
  spike([0, 2.6, 0], [0, 3.1, -0.25], 0.09, rust),
  block([0.95, 1.35, 0.14], armourDark, [-0.68, 1.3, 0.45], [0, 0.2, 0]),
  block([0.18, 1.1, 0.06], rust, [-0.68, 1.3, 0.54], [0, 0.2, 0]),
  limb([0.75, 0.1, 0.35], [0.75, 3, 0.35], 0.06, 0.06, wood),
  spike([0.75, 3, 0.35], [0.75, 3.6, 0.35], 0.16, ice, 1.3),
  ...bothSides((side) => [
    orb(0.27, armour, mirror(side, [0.6, 1.85, 0])),
    spike(mirror(side, [0.6, 2, -0.05]), mirror(side, [0.95, 2.5, -0.15]), 0.13, ice, 1.2),
    limb(mirror(side, [0.6, 1.75, 0]), mirror(side, [0.72, 1.25, 0.35]), 0.14, 0.12, armourDark),
    limb(mirror(side, [0.22, 0.75, 0]), mirror(side, [0.28, 0.05, 0.05]), 0.19, 0.17, armour),
  ]),
  spike([-0.2, 2.35, -0.2], [-0.35, 2.85, -0.4], 0.11, ice, 1.2),
]

const siegeWolf = () => [
  orb(0.62, wolf, [0, 1.2, 0.3], [1.05, 1, 1.15]),
  orb(0.45, wolfDark, [0, 1.05, -0.65], [1, 0.9, 1.25]),
  orb(0.4, wolf, [0, 1.4, 1.15]),
  block([0.34, 0.26, 0.55], wolfDark, [0, 1.25, 1.58]),
  ...eyes('#ffe818', 0.18, 1.55, 1.48, 0.13, 3),
  block([0.66, 0.2, 0.45], iron, [0, 1.75, 1.15], [0.2, 0, 0]),
  spike([0, 1.85, 1.3], [0, 2.3, 1.75], 0.15, ice),
  block([1.25, 0.2, 0.9], iron, [0, 1.82, 0.15]),
  ...[-0.4, 0, 0.4].map((x) => spike([x, 1.9, 0.15], [x * 1.5, 2.55, -0.15], 0.14, armour)),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 1.7, 1]), mirror(side, [0.38, 2.15, 0.85]), 0.13, wolfDark),
    spike(mirror(side, [0.12, 1.15, 1.75]), mirror(side, [0.16, 0.85, 1.85]), 0.06, ice),
    limb(mirror(side, [0.45, 1.1, 0.55]), mirror(side, [0.55, 0.08, 0.9]), 0.2, 0.13, wolf),
    limb(mirror(side, [0.35, 0.95, -0.8]), mirror(side, [0.45, 0.08, -1.1]), 0.2, 0.11, wolfDark),
  ]),
  limb([0, 1.15, -1.15], [0, 1.45, -1.85], 0.18, 0.06, wolf),
]

const signalArcher = () => [
  part(tube(0.3, 0.42, 1, 6), leather, { at: [0, 1.35, 0] }),
  orb(0.29, ash, [0, 2.1, 0]),
  part(cone(0.42, 0.6, 6), rust, { at: [0, 2.45, -0.08], turn: [-0.2, 0, 0] }),
  ...eyes('#ff6810', 0.11, 2.12, 0.28, 0.11, 3),
  part(arc(1, 0.07, Math.PI, 8), wood, { at: [0, 1.6, 0.6], turn: [Math.PI / 2, 0, 0] }),
  block([2, 0.03, 0.03], '#f0e8d8', [0, 1.6, 0.6]),
  limb([0, 1.6, 0.4], [0, 1.6, 1.85], 0.035, 0.035, '#e0d0b0'),
  orb(0.14, '#ff9820', [0, 1.6, 1.92], [1, 1, 1], 1.9),
  part(tube(0.34, 0.22, 0.34, 6), iron, { at: [0, 2.05, -0.62] }),
  spike([0, 2.15, -0.62], [0, 3.05, -0.72], 0.22, '#ffa020', 1.7),
  limb([0, 1.4, -0.3], [0, 1.95, -0.6], 0.08, 0.08, wood),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.75, 0]), mirror(side, [0.55, 1.6, 0.6]), 0.11, 0.09, leather),
    limb(mirror(side, [0.18, 0.9, 0]), mirror(side, [0.3, 0.05, 0.1]), 0.14, 0.11, ashDark),
  ]),
]

const gateBreaker = () => [
  rock(1.05, stoneSkin, [0, 2.35, -0.1], [1.2, 1, 0.9]),
  rock(0.6, ashDark, [0, 1.3, 0], [1.2, 0.9, 1]),
  orb(0.5, stoneSkin, [0, 3.45, 0.5]),
  part(cone(0.62, 0.55, 7), iron, { at: [0, 3.95, 0.45] }),
  ...eyes('#ffffff', 0.2, 3.5, 0.98, 0.15, 3),
  block([0.6, 0.3, 0.35], ash, [0, 3.15, 0.82]),
  limb([0, 1.95, -0.6], [0, 1.95, 2.2], 0.42, 0.42, wood, 1, 8),
  ...[0.4, 1.7].map((z) => part(arc(0.44, 0.09, Math.PI * 2, 8), iron, { at: [0, 1.95, z] })),
  part(cone(0.55, 0.65, 8), iron, { at: [0, 1.95, 2.5], turn: [Math.PI / 2, 0, 0] }),
  ...bothSides((side) => [
    rock(0.55, iron, mirror(side, [1.25, 3, -0.1])),
    spike(mirror(side, [1.35, 3.25, -0.15]), mirror(side, [2.05, 4.1, -0.45]), 0.2, ice),
    limb(mirror(side, [1.3, 2.8, 0]), mirror(side, [1.15, 2, 0.55]), 0.34, 0.3, stoneSkin),
    rock(0.36, stoneSkin, mirror(side, [0.62, 1.88, 0.75])),
    limb(mirror(side, [0.55, 1.15, 0]), mirror(side, [0.8, 0.08, 0.15]), 0.36, 0.4, ash),
  ]),
  ...ringOf(3, (_, index) => spike([(index - 1) * 0.5, 2.9, -0.9], [(index - 1) * 0.85, 3.9, -1.7], 0.18, ice)),
]

export const drumOfTheDead = {
  swarmling: { build: ashCrow, gait: { style: 'flutter', height: 0.3, elevation: 0.5 }, wings: { root: 0.2, floor: 0.6, strength: 0.65 } },
  footman: { build: frozenGuard, gait: { style: 'stomp', height: 0.18 } },
  charger: { build: siegeWolf, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: signalArcher, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: gateBreaker, gait: { style: 'stomp', height: 0.45 } },
} satisfies Partial<Record<EnemyRole, Creature>>
