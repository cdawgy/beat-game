import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const magenta = '#f058b8'
const violet = '#9a5ae0'
const yellow = '#ffd838'
const orange = '#ff8c2a'
const aqua = '#3ff0d0'
const lime = '#a8e048'
const white = '#f8f0e0'
const skin = '#b87850'
const dark = '#45285c'
const wood = '#8a5a34'
const paleWood = '#e8c890'

const paintImp = () => [
  rock(0.36, magenta, [0, 0.45, 0], [1, 0.9, 1]),
  ...ringOf(6, (angle, index) => (index ? [spike([Math.sin(angle) * 0.25, 0.3, Math.cos(angle) * 0.25], [Math.sin(angle) * 0.72, 0.05, Math.cos(angle) * 0.72], 0.13, index % 2 ? magenta : violet)] : [])).flat(),
  ...eyes('#fffbd0', 0.14, 0.58, 0.34, 0.13, 3),
  ...bothSides((side) => [spike(mirror(side, [0.18, 0.68, 0.05]), mirror(side, [0.55, 1.15, -0.1]), 0.11, yellow, 1.2)]),
  limb([0, 0.55, -0.3], [0, 0.95, -0.75], 0.08, 0.05, violet),
  orb(0.18, aqua, [0, 1.03, -0.85], [1, 1.2, 1], 1.8),
]

const fortDrummer = () => [
  ...bothSides((side) => [
    block([0.28, 0.6, 0.3], white, mirror(side, [0.22, 0.3, 0])),
    block([0.32, 0.18, 0.42], dark, mirror(side, [0.22, 0.09, 0.06])),
  ]),
  part(tube(0.38, 0.44, 0.95, 7), violet, { at: [0, 1.08, -0.1] }),
  part(tube(0.62, 0.62, 0.55, 10), orange, { at: [0, 1.05, 0.6], turn: [Math.PI / 2 - 0.5, 0, 0] }),
  part(tube(0.54, 0.54, 0.6, 10), white, { at: [0, 1.05, 0.6], turn: [Math.PI / 2 - 0.5, 0, 0] }),
  part(arc(0.62, 0.07, Math.PI * 2, 12), aqua, { at: [0, 1.19, 0.86], turn: [-0.5, 0, 0], glow: 1.5 }),
  orb(0.32, skin, [0, 1.82, -0.05]),
  ...eyes('#fffbd0', 0.13, 1.86, 0.26, 0.1),
  part(tube(0.34, 0.3, 0.55, 8), yellow, { at: [0, 2.32, -0.08] }),
  part(cone(0.18, 0.7, 5), magenta, { at: [0, 2.9, -0.12] }),
  ...bothSides((side) => [
    limb(mirror(side, [0.4, 1.45, -0.1]), mirror(side, [0.85, 1.55, 0.35]), 0.12, 0.1, violet),
    limb(mirror(side, [0.85, 1.55, 0.35]), mirror(side, [1.15, 2.2, 0.65]), 0.05, 0.05, wood),
    orb(0.14, white, mirror(side, [1.17, 2.25, 0.67]), [1, 1, 1], 1.4),
  ]),
]

const carnivalBull = () => [
  rock(0.72, violet, [0, 1, -0.45], [0.95, 0.85, 1.45]),
  rock(0.68, violet, [0, 1.2, 0.35], [1.1, 1, 0.9]),
  rock(0.45, orange, [0, 0.95, 1.1], [0.95, 0.9, 1.1]),
  block([0.45, 0.28, 0.35], white, [0, 0.78, 1.52]),
  ...eyes('#fffbd0', 0.27, 1.12, 1.45, 0.14, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.3, 1.05]), mirror(side, [0.95, 1.35, 1.2]), 0.15, 0.1, white),
    spike(mirror(side, [0.95, 1.35, 1.2]), mirror(side, [1.05, 1.65, 1.95]), 0.1, yellow, 1.3),
    ...[0.45, -1].flatMap((z) => [
      limb(mirror(side, [0.45, 0.7, z]), mirror(side, [0.5, 0.14, z + 0.08]), 0.18, 0.12, dark),
      block([0.26, 0.18, 0.32], yellow, mirror(side, [0.5, 0.09, z + 0.1])),
    ]),
    sheet([mirror(side, [0.55, 1.4, -0.3]), mirror(side, [1.05, 1.5, -1.3]), mirror(side, [0.85, 1.35, -1.5]), mirror(side, [1.35, 1.25, -2.4])], side > 0 ? aqua : magenta, 1.4),
  ]),
  sheet([[0, 1.8, -0.2], [0.28, 1.95, -1.4], [-0.1, 1.85, -1.9], [0.15, 1.75, -2.7]], yellow, 1.4),
  ...ringOf(7, (angle, index) => orb(0.16, [magenta, yellow, aqua][index % 3], [Math.sin(angle) * 0.66, 1.25 + Math.cos(angle) * 0.6, 0.75], [1, 1, 1], 1.5)),
]

const flowerGunner = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.12, 1.1, -0.05]), mirror(side, [0.45, 0.05, 0.15]), 0.09, 0.07, lime),
    sheet([mirror(side, [0.3, 0.55, 0.05]), mirror(side, [0.95, 0.85, 0.15]), mirror(side, [1.05, 0.55, -0.1])], lime),
  ]),
  part(tube(0.12, 0.18, 0.95, 6), lime, { at: [0, 1.45, -0.05] }),
  ...ringOf(8, (angle, index) =>
    sheet([[0, 2.15, 0.15], [Math.sin(angle - 0.36) * 0.75, 2.15 + Math.cos(angle - 0.36) * 0.75, 0], [Math.sin(angle) * 1.25, 2.15 + Math.cos(angle) * 1.25, -0.25], [Math.sin(angle + 0.36) * 0.75, 2.15 + Math.cos(angle + 0.36) * 0.75, 0]], index % 2 ? magenta : orange, 1.15),
  ),
  rock(0.45, yellow, [0, 2.15, 0.15], [1, 1, 0.8]),
  part(tube(0.24, 0.3, 0.9, 8), dark, { at: [0, 2.15, 0.7], turn: [Math.PI / 2, 0, 0] }),
  part(arc(0.27, 0.07, Math.PI * 2, 9), aqua, { at: [0, 2.15, 1.18], glow: 2.2 }),
  ...eyes('#fffbd0', 0.22, 2.52, 0.45, 0.12, 3),
]

const stiltGiant = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.5, 4, 0]), mirror(side, [1.6, 0.15, 0.25]), 0.22, 0.18, paleWood),
    block([0.55, 0.22, 0.75], paleWood, mirror(side, [1.6, 0.11, 0.3])),
    band(0.27, 0.1, magenta, mirror(side, [1.23, 1.45, 0.16])),
    band(0.25, 0.09, aqua, mirror(side, [1.44, 0.72, 0.21])),
    limb(mirror(side, [0.7, 4.55, 0]), mirror(side, [2.6, 4.2, 0.35]), 0.34, 0.22, violet),
    orb(0.32, skin, mirror(side, [2.75, 4.15, 0.4])),
    ...[[2, magenta], [1.5, aqua]].flatMap(([x, hex]) => sheet([mirror(side, [(x as number) - 0.35, 4.2, 0.2]), mirror(side, [(x as number) + 0.3, 4.25, 0.25]), mirror(side, [(x as number) + 0.2, 2.6, -0.2]), mirror(side, [(x as number) - 0.1, 3.1, -0.1])], hex as string, 1.3)),
  ]),
  part(cone(0.9, 1.2, 10), orange, { at: [0, 4.4, 0] }),
  part(arc(0.86, 0.11, Math.PI * 2, 12), aqua, { at: [0, 3.85, 0], turn: [Math.PI / 2, 0, 0], glow: 1.5 }),
  part(tube(0.7, 0.55, 1.1, 8), violet, { at: [0, 4.3, 0] }),
  orb(0.55, skin, [0, 5.2, 0.05]),
  ...eyes('#fffbd0', 0.22, 5.3, 0.55, 0.18, 3),
  part(tube(1.15, 1.2, 0.12, 10), yellow, { at: [0, 5.65, 0] }),
  part(tube(0.5, 0.6, 0.8, 8), magenta, { at: [0, 6.1, 0] }),
  ...ringOf(5, (angle, index) => spike([Math.sin(angle) * 0.25, 6.45, Math.cos(angle) * 0.25], [Math.sin(angle) * 1.1, 7.35, Math.cos(angle) * 1.1], 0.22, [aqua, lime, orange, magenta, yellow][index], 1.3)),
]

const flagWing = (side: number) => [
  sheet([mirror(side, [0.22, 1, 0.2]), mirror(side, [1.9, 1.15, 0.45]), mirror(side, [1.4, 1.1, 0.02])], magenta, 1.15),
  sheet([mirror(side, [0.22, 1, 0.1]), mirror(side, [1.4, 1.09, 0.02]), mirror(side, [1.65, 1.05, -0.5])], yellow, 1.15),
  sheet([mirror(side, [0.22, 0.99, -0.1]), mirror(side, [1.1, 1.03, -0.25]), mirror(side, [1, 1.01, -0.85])], aqua, 1.15),
  limb(mirror(side, [0.22, 1.03, 0.2]), mirror(side, [1.9, 1.17, 0.45]), 0.09, 0.03, dark),
]

const flagMagpie = () => [
  orb(0.34, dark, [0, 0.98, 0], [0.95, 0.95, 1.4]),
  orb(0.22, white, [0, 0.88, 0.1], [1, 0.8, 1.5]),
  orb(0.27, violet, [0, 1.2, 0.48]),
  spike([0, 1.18, 0.64], [0, 1.05, 1.1], 0.11, orange),
  ...eyes('#fffbd0', 0.14, 1.3, 0.67, 0.11, 3),
  ...bothSides(flagWing),
  limb([0, 1, -0.4], [0, 1.05, -2.1], 0.05, 0.03, wood),
  sheet([[0, 1.08, -1], [0.85, 1.06, -1.45], [0, 1.08, -1.9]], orange, 1.4),
  sheet([[0, 1.08, -1], [-0.3, 1.06, -1.2], [0, 1.08, -1.4]], yellow, 1.3),
  ...ringOf(3, (_, index) => spike([0, 1.38, 0.45 - index * 0.14], [0, 1.7 - index * 0.07, 0.3 - index * 0.2], 0.08, [magenta, yellow, aqua][index], 1.3)),
  block([0.1, 0.1, 0.4], lime, [0, 1.3, -0.15]),
]

export const paintedFort = {
  swarmling: { build: paintImp, gait: { style: 'hop', height: 0.7 } },
  footman: { build: fortDrummer, gait: { style: 'hop', height: 0.6 } },
  charger: { build: carnivalBull, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: flowerGunner, gait: { style: 'hop', height: 0.45 } },
  crusher: { build: stiltGiant, gait: { style: 'lumber', height: 0.4 } },
  drifter: { build: flagMagpie, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
