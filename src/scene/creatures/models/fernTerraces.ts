import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const lime = '#cdea4a'
const limeShade = '#8fbc34'
const belly = '#fff0b8'
const straw = '#f0c850'
const sack = '#d8a468'
const coat = '#d86a2c'
const wood = '#8a5a30'
const wool = '#f0e4c4'
const woolShade = '#c8b48c'
const horn = '#e8a838'
const hoof = '#4a3424'
const goatWhite = '#ece8dc'
const hide = '#97a6cc'
const hideShade = '#6c7aaa'
const smoke = '#cfd4dc'
const smokeShade = '#8e96a8'

const fernFrog = () => [
  rock(0.4, lime, [0, 0.42, -0.05], [1.1, 0.7, 1.05]),
  block([0.3, 0.1, 0.5], belly, [0, 0.66, -0.1]),
  ...bothSides((side) => [
    orb(0.17, lime, mirror(side, [0.24, 0.72, 0.3])),
    block([0.14, 0.12, 0.08], '#ffb428', mirror(side, [0.26, 0.76, 0.46]), [0, 0, 0], 2.6),
    limb(mirror(side, [0.3, 0.45, -0.2]), mirror(side, [0.9, 0.5, -0.05]), 0.14, 0.1, limeShade),
    limb(mirror(side, [0.9, 0.5, -0.05]), mirror(side, [0.55, 0.05, -0.55]), 0.1, 0.07, limeShade),
    sheet([mirror(side, [0.55, 0.06, -0.55]), mirror(side, [1.05, 0.04, -0.65]), mirror(side, [0.8, 0.04, -0.95]), mirror(side, [0.45, 0.04, -0.9])], lime),
    limb(mirror(side, [0.28, 0.38, 0.2]), mirror(side, [0.65, 0.05, 0.55]), 0.09, 0.05, limeShade),
  ]),
  block([0.45, 0.06, 0.08], coat, [0, 0.4, 0.42]),
]

const scarecrow = () => [
  part(tube(0.1, 0.12, 0.8, 5), wood, { at: [0, 0.4, 0] }),
  part(cone(0.6, 1.05, 6), coat, { at: [0, 1.15, 0] }),
  limb([-1.65, 1.55, 0], [1.65, 1.55, 0], 0.1, 0.1, sack),
  ...bothSides((side) => [
    limb(mirror(side, [0.15, 1.55, 0]), mirror(side, [0.85, 1.55, 0]), 0.26, 0.17, coat),
    ...[-0.2, 0, 0.2].map((spread) => spike(mirror(side, [0.95, 1.55, 0]), mirror(side, [1.45, 1.45 + spread, spread]), 0.09, straw)),
  ]),
  orb(0.34, sack, [0, 1.95, 0.02]),
  ...eyes('#ffe070', 0.13, 2.02, 0.3, 0.1),
  block([0.28, 0.05, 0.06], hoof, [0, 1.84, 0.32]),
  part(tube(0.55, 0.6, 0.08, 9), straw, { at: [0, 2.22, 0], turn: [-0.12, 0, 0.08] }),
  part(cone(0.36, 0.55, 8), straw, { at: [0, 2.52, -0.03] }),
  part(arc(0.3, 0.05, Math.PI * 2, 9), '#5a9a4a', { at: [0, 2.32, -0.02], turn: [Math.PI / 2, 0, 0] }),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.25, 0.75, Math.cos(angle) * 0.25], [Math.sin(angle) * 0.6, 0.35, Math.cos(angle) * 0.6], 0.07, straw)),
]

const stepRam = () => [
  rock(0.72, wool, [0, 1.05, -0.3], [0.95, 0.85, 1.35]),
  rock(0.45, wool, [0.35, 1.45, -0.65]),
  rock(0.45, wool, [-0.35, 1.45, -0.55]),
  rock(0.5, woolShade, [0, 1.5, -0.1]),
  rock(0.42, wool, [0, 1.45, -1]),
  rock(0.38, '#b47c44', [0, 1.02, 0.85], [0.9, 1, 1.2]),
  block([0.34, 0.3, 0.45], hoof, [0, 0.85, 1.28]),
  ...eyes('#ffe070', 0.27, 1.13, 1.2, 0.13, 3),
  ...bothSides((side) => [
    part(arc(0.42, 0.19, Math.PI * 1.6, 9), horn, { turn: [0, Math.PI / 2, 0], at: mirror(side, [0.58, 1.25, 0.65]) }),
    spike(mirror(side, [0.58, 0.95, 0.95]), mirror(side, [0.95, 1.05, 1.5]), 0.11, belly),
    ...[0.35, -0.95].flatMap((z) => [
      limb(mirror(side, [0.42, 0.8, z]), mirror(side, [0.45, 0.14, z + 0.08]), 0.15, 0.11, '#b47c44'),
      block([0.24, 0.16, 0.3], hoof, mirror(side, [0.45, 0.08, z + 0.1])),
    ]),
  ]),
  spike([0, 1.1, -1.25], [0, 1.45, -1.75], 0.2, wool),
]

const slingGoat = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 1, -0.1]), mirror(side, [0.32, 0.55, -0.3]), 0.14, 0.09, goatWhite),
    limb(mirror(side, [0.32, 0.55, -0.3]), mirror(side, [0.26, 0.08, 0]), 0.08, 0.07, goatWhite),
    block([0.18, 0.12, 0.26], hoof, mirror(side, [0.26, 0.07, 0.03])),
    limb(mirror(side, [0.14, 2.32, 0]), mirror(side, [0.45, 2.75, -0.35]), 0.09, 0.05, horn),
    limb(mirror(side, [0.45, 2.75, -0.35]), mirror(side, [0.72, 2.6, -0.65]), 0.05, 0.01, horn),
    sheet([mirror(side, [0.24, 2.15, 0]), mirror(side, [0.75, 2.05, -0.05]), mirror(side, [0.3, 1.98, 0.02])], goatWhite),
  ]),
  part(tube(0.24, 0.3, 0.95, 6), goatWhite, { at: [0, 1.45, -0.06] }),
  block([0.6, 0.14, 0.5], '#3c9a5c', [0, 1.3, -0.06]),
  orb(0.28, goatWhite, [0, 2.15, 0.08]),
  block([0.24, 0.22, 0.34], woolShade, [0, 2.05, 0.36]),
  spike([0, 1.93, 0.4], [0, 1.55, 0.46], 0.09, goatWhite),
  ...eyes('#ffb428', 0.14, 2.22, 0.3, 0.1),
  limb([-0.22, 1.75, 0], [-0.3, 1.6, 0.85], 0.1, 0.07, goatWhite),
  limb([-0.3, 1.45, 0.85], [-0.3, 1.8, 0.85], 0.09, 0.09, wood),
  ...[-0.72, 0.12].map((x) => limb([-0.3, 1.8, 0.85], [x, 2.45, 0.9], 0.08, 0.06, wood)),
  limb([0.22, 1.75, 0], [0.4, 1.95, -0.1], 0.1, 0.07, goatWhite),
  ...[-0.72, 0.12].map((x) => limb([x, 2.45, 0.9], [0.4, 1.95, -0.1], 0.03, 0.03, coat, 1.2, 3)),
  orb(0.14, '#ffd24a', [0.4, 1.95, -0.1], [1, 1, 1], 2.2),
]

const waterBuffalo = () => [
  rock(1.35, hide, [0, 1.95, -0.6], [1.15, 1, 1.3]),
  rock(1.25, hideShade, [0, 2.55, 0.35], [1.2, 0.95, 0.9]),
  rock(0.72, hide, [0, 2.1, 1.65], [1, 0.95, 1.1]),
  block([0.85, 0.55, 0.65], '#c8a088', [0, 1.75, 2.3]),
  part(arc(0.24, 0.07, Math.PI * 2, 9), '#ffd24a', { at: [0, 1.45, 2.66], glow: 1.6 }),
  ...eyes('#ffcf40', 0.45, 2.32, 2.28, 0.2, 3.2),
  block([1.1, 0.3, 0.5], belly, [0, 2.75, 1.65]),
  ...bothSides((side) => [
    limb(mirror(side, [0.4, 2.8, 1.6]), mirror(side, [1.75, 2.9, 1.3]), 0.32, 0.25, wool),
    limb(mirror(side, [1.75, 2.9, 1.3]), mirror(side, [2.65, 3.45, 0.75]), 0.25, 0.14, wool),
    limb(mirror(side, [2.65, 3.45, 0.75]), mirror(side, [2.5, 4.05, -0.05]), 0.14, 0.02, horn),
    sheet([mirror(side, [0.6, 2.35, 1.5]), mirror(side, [1.35, 2.05, 1.35]), mirror(side, [0.65, 2, 1.45])], hideShade),
    ...[0.55, -1.45].flatMap((z) => [
      limb(mirror(side, [0.95, 1.6, z]), mirror(side, [1.05, 0.25, z + 0.1]), 0.46, 0.32, hideShade),
      part(tube(0.34, 0.42, 0.3, 6), hoof, { at: mirror(side, [1.05, 0.15, z + 0.1]) }),
    ]),
  ]),
  ...[-1.4, -0.8, -0.2].map((z) => spike([0, 3.05, z], [0, 3.55, z - 0.25], 0.22, '#6fe08a', 1.1, 5)),
  limb([0, 2.2, -2.2], [0, 1, -2.75], 0.14, 0.07, hideShade),
  orb(0.24, hoof, [0, 0.9, -2.8], [1, 1.5, 1]),
]

const smokeWing = (side: number) => [
  sheet([mirror(side, [0.22, 1, 0.15]), mirror(side, [1, 1.18, 0.5]), mirror(side, [1.7, 1.08, 0.15]), mirror(side, [1.35, 1.04, -0.05]), mirror(side, [1.6, 1.02, -0.4]), mirror(side, [1.1, 1, -0.35]), mirror(side, [1.15, 0.99, -0.75]), mirror(side, [0.25, 0.97, -0.4])], smoke),
  limb(mirror(side, [0.22, 1.03, 0.15]), mirror(side, [1, 1.21, 0.5]), 0.11, 0.07, smokeShade),
  limb(mirror(side, [1, 1.21, 0.5]), mirror(side, [1.7, 1.1, 0.15]), 0.07, 0.02, smokeShade),
  rock(0.17, smoke, mirror(side, [1.65, 1.08, -0.65])),
]

const smokeMagpie = () => [
  orb(0.34, smoke, [0, 0.98, 0], [0.95, 0.95, 1.4]),
  orb(0.27, smokeShade, [0, 1.2, 0.48]),
  spike([0, 1.18, 0.64], [0, 1.05, 1.12], 0.11, '#ffb428'),
  ...eyes('#ffd24a', 0.14, 1.3, 0.67, 0.11, 3),
  ...bothSides(smokeWing),
  rock(0.27, smoke, [0, 0.98, -0.72]),
  rock(0.22, smokeShade, [0.14, 1, -1.18]),
  rock(0.18, smoke, [-0.08, 1.04, -1.55]),
  rock(0.12, smokeShade, [0.08, 1.06, -1.88]),
  spike([0, 1.4, 0.45], [0, 1.72, 0.2], 0.09, '#ffd24a', 1.3),
]

export const fernTerraces = {
  swarmling: { build: fernFrog, gait: { style: 'hop', height: 0.8 } },
  footman: { build: scarecrow, gait: { style: 'hop', height: 0.6 } },
  charger: { build: stepRam, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: slingGoat, gait: { style: 'hop', height: 0.45 } },
  crusher: { build: waterBuffalo, gait: { style: 'lumber', height: 0.3 } },
  drifter: { build: smokeMagpie, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
