import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const mothBody = '#e8d8f8'
const mothWing = '#c890e8'
const mothSpot = '#f090b8'
const skin = '#f0d0c4'
const gown = '#b8d0f4'
const gownShade = '#8a9cd8'
const mare = '#8a68c8'
const mareDark = '#5c449c'
const mane = '#f0a0c8'
const sack = '#c8a878'
const sackDark = '#94785c'
const pillow = '#e4dcfc'
const pillowShade = '#b4a4e4'
const quilt = '#d880ac'

const dreamMoth = () => [
  orb(0.2, mothBody, [0, 1.3, 0], [1, 1, 2]),
  orb(0.22, mothBody, [0, 1.38, 0.45]),
  ...eyes('#ff90ff', 0.14, 1.45, 0.64, 0.14, 3),
  ...bothSides((side) => [
    sheet([mirror(side, [0.15, 1.38, 0.1]), mirror(side, [0.8, 1.6, 0.75]), mirror(side, [1.35, 1.52, 0.25]), mirror(side, [1.05, 1.4, -0.1]), mirror(side, [0.15, 1.32, -0.05])], mothWing),
    sheet([mirror(side, [0.15, 1.3, -0.1]), mirror(side, [0.95, 1.4, -0.25]), mirror(side, [0.85, 1.3, -0.8]), mirror(side, [0.4, 1.28, -0.7]), mirror(side, [0.12, 1.28, -0.35])], mothSpot),
    orb(0.14, mothSpot, mirror(side, [0.85, 1.54, 0.35]), [1, 0.3, 1]),
    limb(mirror(side, [0.08, 1.55, 0.55]), mirror(side, [0.45, 2, 0.8]), 0.035, 0.02, mothSpot),
  ]),
]

const sleepwalker = () => [
  part(tube(0.22, 0.6, 1.55, 7), gown, { at: [0, 1.05, 0] }),
  part(tube(0.62, 0.62, 0.12, 7), gownShade, { at: [0, 0.32, 0] }),
  orb(0.36, skin, [0, 2.15, 0.05]),
  ...eyes('#60d8ff', 0.15, 2.14, 0.4, 0.16, 3),
  part(cone(0.38, 0.95, 6), quilt, { at: [0, 2.62, -0.2], turn: [-0.6, 0, 0] }),
  orb(0.14, pillow, [0, 2.9, -0.62]),
  ...bothSides((side) => [
    limb(mirror(side, [0.26, 1.7, 0]), mirror(side, [0.32, 1.72, 1.15]), 0.13, 0.09, gown),
    orb(0.11, skin, mirror(side, [0.32, 1.68, 1.28])),
    limb(mirror(side, [0.18, 0.35, 0]), mirror(side, [0.2, 0.02, 0.15]), 0.09, 0.09, skin),
  ]),
]

const nightMare = () => [
  orb(0.6, mare, [0, 1.45, 0], [0.9, 0.95, 1.55]),
  limb([0, 1.6, 0.7], [0, 2.55, 1.15], 0.34, 0.22, mare),
  orb(0.28, mare, [0, 2.7, 1.25]),
  limb([0, 2.7, 1.3], [0, 2.2, 1.95], 0.22, 0.15, mareDark),
  ...eyes('#ff5090', 0.2, 2.8, 1.45, 0.13, 3),
  ...ringOf(6, (_, index) => spike([0, 2.95 - index * 0.2, 1.1 - index * 0.22], [(index % 2 ? 0.25 : -0.25), 3.45 - index * 0.14, 0.4 - index * 0.36], 0.18, mane, 1.25)),
  spike([0, 1.75, -0.85], [0.3, 1.5, -2.2], 0.3, mane, 1.25),
  spike([0, 1.55, -0.85], [-0.35, 0.75, -1.85], 0.22, mane),
  ...bothSides((side) => [
    spike(mirror(side, [0.14, 2.9, 1.15]), mirror(side, [0.26, 3.3, 1.05]), 0.09, mare),
    limb(mirror(side, [0.32, 1.25, 0.6]), mirror(side, [0.36, 0.55, 1.15]), 0.16, 0.1, mare),
    limb(mirror(side, [0.36, 0.55, 1.15]), mirror(side, [0.36, 0.05, 0.9]), 0.09, 0.1, mareDark),
    limb(mirror(side, [0.32, 1.25, -0.65]), mirror(side, [0.42, 0.05, -1]), 0.19, 0.09, mareDark),
  ]),
]

const sandMan = () => [
  part(cone(0.82, 1.5, 7), sack, { at: [0, 0.75, 0] }),
  orb(0.42, sackDark, [0, 1.6, 0], [1.1, 0.85, 1]),
  orb(0.32, sack, [0, 2.1, 0.1]),
  part(cone(0.62, 0.55, 9), '#6a5a94', { at: [0, 2.55, 0.05] }),
  ...eyes('#ffe040', 0.12, 2.12, 0.42, 0.12, 3),
  orb(0.5, sack, [-0.55, 1.75, -0.45], [1, 1.2, 1]),
  spike([-0.55, 2.2, -0.45], [-0.75, 2.7, -0.55], 0.16, sackDark),
  limb([0.35, 1.7, 0], [0.85, 1.55, 0.55], 0.14, 0.1, sackDark),
  part(cone(0.24, 0.34, 6), '#ffe8a0', { at: [0.9, 1.82, 0.65], turn: [Math.PI, 0, 0] }),
  part(cone(0.24, 0.34, 6), '#ffe8a0', { at: [0.9, 1.48, 0.65] }),
  ...[1.28, 2.02].map((y) => part(tube(0.3, 0.3, 0.08, 6), '#8a6a50', { at: [0.9, y, 0.65] })),
  ...[0, 1, 2].map((grain) => orb(0.09 - grain * 0.015, '#ffe080', [0.95 + grain * 0.08, 0.95 - grain * 0.3, 0.75 + grain * 0.1], [1, 1, 1], 1.6)),
]

const pillowOgre = () => [
  orb(1.15, pillow, [0, 2, 0], [1.15, 1, 0.8]),
  orb(0.75, pillowShade, [0, 1.15, 0], [1.3, 0.8, 0.9]),
  orb(0.6, pillow, [0, 3.4, 0.25], [1.25, 0.85, 0.9]),
  ...eyes('#a070ff', 0.28, 3.45, 0.82, 0.2, 3),
  block([0.5, 0.09, 0.1], '#5a3a7a', [0, 3.15, 0.8]),
  block([1.5, 0.14, 0.12], quilt, [0, 2.45, 0.92], [0, 0, 0.5]),
  block([1.5, 0.14, 0.12], quilt, [0, 1.85, 0.95], [0, 0, -0.45]),
  part(arc(1.2, 0.16, Math.PI * 2, 10), quilt, { at: [0, 1.4, 0], turn: [Math.PI / 2, 0, 0], stretch: [1.1, 1, 0.85] }),
  ...bothSides((side) => [
    spike(mirror(side, [0.55, 3.75, 0.2]), mirror(side, [1.05, 4.2, 0.15]), 0.18, pillowShade),
    spike(mirror(side, [1, 2.7, 0]), mirror(side, [1.75, 3.15, 0]), 0.3, pillow),
    orb(0.45, pillowShade, mirror(side, [1.55, 2.1, 0.2]), [0.85, 1.25, 0.85]),
    orb(0.62, pillow, mirror(side, [1.85, 1.15, 0.55]), [1, 0.9, 1]),
    orb(0.45, quilt, mirror(side, [0.65, 0.35, 0.15]), [1, 0.8, 1.2]),
  ]),
]

export const sleepersField = {
  swarmling: { build: dreamMoth, gait: { style: 'flutter', height: 0.45, elevation: 0.3 }, wings: { root: 0.2, floor: 0.6, strength: 0.6 } },
  footman: { build: sleepwalker, gait: { style: 'lumber', height: 0.12 } },
  charger: { build: nightMare, gait: { style: 'gallop', height: 0.65 }, scale: 0.92 },
  shooter: { build: sandMan, gait: { style: 'hover', height: 0.15, elevation: 0.1 } },
  crusher: { build: pillowOgre, gait: { style: 'stomp', height: 0.5 } },
} satisfies Partial<Record<EnemyRole, Creature>>
