import { arc, bothSides, cone, part, tube, type Triple } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const pale = '#e6dcd0'
const paleShade = '#b8aab8'
const clay = '#c09078'
const clayDark = '#84606c'
const armour = '#a8a4c4'
const armourDark = '#68648c'
const char = '#1e1a2e'
const lamp = '#7adfff'
const violet = '#c0a0ff'
const jaw = '#e8a860'

const legs = (spread: number, height: number, places: number[], colour: string, thick = 0.05) =>
  bothSides((side) =>
    places.flatMap((z) => [
      limb(mirror(side, [0.14, height, z]), mirror(side, [spread * 0.7, height + 0.18, z * 1.35]), thick, thick * 0.8, colour),
      limb(mirror(side, [spread * 0.7, height + 0.18, z * 1.35]), mirror(side, [spread, 0.03, z * 1.6]), thick * 0.8, thick * 0.5, colour),
    ]),
  )

const ashTermite = () => [
  orb(0.3, pale, [0, 0.38, -0.42], [0.85, 0.75, 1.3]),
  orb(0.17, paleShade, [0, 0.36, 0]),
  orb(0.25, jaw, [0, 0.4, 0.34], [1, 0.8, 1]),
  ...legs(0.62, 0.3, [-0.12, 0.02, 0.16], clayDark, 0.04),
  ...bothSides((side) => [
    limb(mirror(side, [0.12, 0.36, 0.52]), mirror(side, [0.3, 0.34, 0.78]), 0.07, 0.05, clayDark),
    spike(mirror(side, [0.3, 0.34, 0.78]), mirror(side, [0.03, 0.34, 0.94]), 0.06, clayDark),
    spike(mirror(side, [0.08, 0.5, 0.45]), mirror(side, [0.34, 0.82, 0.66]), 0.025, pale),
  ]),
  ...eyes(lamp, 0.13, 0.52, 0.5, 0.08, 3),
]

const moundSoldier = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 0.85, -0.05]), mirror(side, [0.32, 0.4, 0.14]), 0.13, 0.09, clayDark),
    limb(mirror(side, [0.32, 0.4, 0.14]), mirror(side, [0.34, 0.04, 0]), 0.09, 0.07, clayDark),
    limb(mirror(side, [0.34, 1.3, 0]), mirror(side, [0.62, 1.05, 0.25]), 0.1, 0.07, clay),
    limb(mirror(side, [0.22, 1.85, 0.45]), mirror(side, [0.62, 1.8, 0.95]), 0.14, 0.1, jaw),
    spike(mirror(side, [0.62, 1.8, 0.95]), mirror(side, [0.1, 1.72, 1.4]), 0.13, jaw),
  ]),
  rock(0.42, clay, [0, 1.15, -0.02], [1, 1.15, 0.8]),
  orb(0.34, pale, [0, 0.78, -0.3], [1, 0.9, 1.2]),
  rock(0.46, clay, [0, 1.85, 0.12], [1, 0.82, 1.05]),
  block([0.14, 0.12, 0.7], clayDark, [0, 2.22, 0.05], [0.1, 0, 0]),
  ...eyes(lamp, 0.22, 1.98, 0.52, 0.11, 3),
  limb([0.66, 0.2, 0.3], [0.64, 2.35, 0.3], 0.04, 0.04, clayDark),
  spike([0.64, 2.3, 0.3], [0.63, 2.85, 0.3], 0.13, armour),
]

const armouredPangolin = () => {
  const spine: [number, number, number][] = [[0.95, 0.66, 0.26], [0.55, 0.9, 0.42], [0.1, 1.02, 0.52], [-0.38, 0.98, 0.5], [-0.82, 0.82, 0.4], [-1.22, 0.62, 0.3], [-1.6, 0.44, 0.22], [-1.95, 0.3, 0.14]]
  return [
    ...spine.map(([z, y, radius]) => rock(radius, armourDark, [0, y, z], [1.05, 0.8, 1])),
    ...spine.slice(0, 7).flatMap(([z, y, radius], index) =>
      [-1, 0, 1].map((column) =>
        part(cone(radius * 0.55, radius * 1.15, 4), column || index % 2 ? armour : violet, {
          at: [column * radius * 0.72, y + radius * (column ? 0.5 : 0.82), z - radius * 0.25],
          turn: [-Math.PI / 2 + 0.45, 0, -column * 0.65],
          stretch: [1.1, 1, 0.45],
        }),
      ),
    ),
    limb([0, 0.72, 0.95], [0, 0.55, 1.45], 0.24, 0.15, pale),
    part(cone(0.16, 0.45, 5), pale, { at: [0, 0.5, 1.65], turn: [Math.PI / 2 + 0.25, 0, 0] }),
    orb(0.07, char, [0, 0.45, 1.88]),
    ...eyes(lamp, 0.16, 0.74, 1.42, 0.09, 3),
    ...bothSides((side) => [
      spike(mirror(side, [0.16, 0.72, 1.2]), mirror(side, [0.36, 1, 1.05]), 0.09, armour),
      ...[0.55, -0.6].flatMap((z) => [
        limb(mirror(side, [0.36, 0.65, z]), mirror(side, [0.55, 0.14, z + 0.12]), 0.16, 0.11, clayDark),
        ...[-0.08, 0.08].map((x) => spike(mirror(side, [0.55 + x, 0.14, z + 0.2]), mirror(side, [0.57 + x, 0.03, z + 0.52]), 0.05, pale)),
      ]),
    ]),
  ]
}

const needleThrower = () => [
  orb(0.3, armourDark, [0, 0.8, -0.35], [0.85, 0.85, 1.35]),
  orb(0.17, armour, [0, 0.95, 0.02]),
  limb([0, 0.95, 0], [0, 1.45, 0.2], 0.14, 0.11, armour),
  orb(0.23, pale, [0, 1.6, 0.28], [1.15, 0.85, 1]),
  ...eyes(violet, 0.16, 1.66, 0.46, 0.11, 3),
  ...legs(0.62, 0.7, [-0.2, 0.05], clayDark, 0.045),
  ...[-1.15, -0.75, -0.38, 0, 0.38, 0.75, 1.15].flatMap((angle) => {
    const tip: Triple = [Math.sin(angle) * 1.15, 1.05 + Math.cos(angle) * 0.95, -0.75]
    return [limb([0, 0.95, -0.4], tip, 0.045, 0.02, pale), orb(0.055, lamp, tip, [1, 1, 1], 2.8)]
  }),
  ...bothSides((side) => [
    limb(mirror(side, [0.16, 1.2, 0.15]), mirror(side, [0.5, 1.15, 0.45]), 0.06, 0.04, armourDark),
    spike(mirror(side, [0.5, 1.15, 0.3]), mirror(side, [0.45, 1.3, 1.25]), 0.05, jaw, 1.5),
  ]),
]

const clayColossus = () => [
  ...bothSides((side) => [
    part(tube(0.4, 0.55, 1.25, 7), clayDark, { at: [side * 0.6, 0.62, 0] }),
    rock(0.5, clayDark, mirror(side, [0.62, 0.2, 0.2]), [1, 0.5, 1.3]),
    rock(0.72, clay, mirror(side, [1.25, 2.85, 0]), [1.1, 0.9, 1]),
    limb(mirror(side, [1.3, 2.7, 0]), mirror(side, [1.85, 1.75, 0.3]), 0.36, 0.3, clayDark),
    limb(mirror(side, [1.85, 1.75, 0.3]), mirror(side, [1.8, 0.85, 0.9]), 0.34, 0.45, clay),
    rock(0.56, clay, mirror(side, [1.78, 0.62, 1.05])),
    part(cone(0.3, 1.05, 6), clay, { at: [side * 1.25, 3.85, -0.15], turn: [0, 0, -side * 0.18] }),
    part(cone(0.18, 0.6, 5), clayDark, { at: [side * 0.82, 3.7, -0.4] }),
    block([0.16, 0.26, 0.08], lamp, mirror(side, [1.28, 2.95, 0.72]), [0, side * 0.3, 0], 3),
  ]),
  part(tube(1.05, 0.7, 1.9, 8), clay, { at: [0, 2.2, 0], stretch: [1, 1, 0.8] }),
  part(tube(0.8, 0.8, 0.22, 8), clayDark, { at: [0, 1.3, 0], stretch: [1, 1, 0.85] }),
  ...[-0.38, 0, 0.38].flatMap((x) => [1.85, 2.4].map((y) => block([0.18, 0.3, 0.08], lamp, [x, y, 0.72 + (y > 2 ? 0.08 : 0)], [-0.12, 0, 0], 2.6))),
  rock(0.45, clayDark, [0, 3.35, 0.25], [1.1, 0.8, 1]),
  ...eyes(violet, 0.18, 3.42, 0.7, 0.14, 3.2),
  part(cone(0.32, 1.5, 6), clay, { at: [0, 4.3, -0.1] }),
  part(cone(0.2, 0.8, 5), clayDark, { at: [0.3, 3.85, -0.35], turn: [-0.2, 0, -0.3] }),
  ...ringOf(5, (angle) => orb(0.14, clayDark, [Math.sin(angle) * 0.95, 1.6 + Math.sin(angle * 2) * 0.35, Math.cos(angle) * 0.75])),
  sheet([[0, 3.05, 0.85], [-0.45, 2.9, 0.8], [0, 2.68, 0.92], [0.45, 2.9, 0.8], [0, 3.05, 0.85]], clayDark),
  part(arc(1.02, 0.09, Math.PI * 2, 10), pale, { at: [0, 3.02, 0], turn: [Math.PI / 2, 0, 0], stretch: [1, 1, 0.8] }),
]

export const termiteCity = {
  swarmling: { build: ashTermite, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: moundSoldier, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: armouredPangolin, gait: { style: 'gallop', height: 0.3 } },
  shooter: { build: needleThrower, gait: { style: 'scuttle', height: 0.25 } },
  crusher: { build: clayColossus, gait: { style: 'stomp', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
