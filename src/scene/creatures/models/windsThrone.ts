import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const hail = '#b8c8e4'
const robe = '#7c4c94'
const robeDark = '#4c2c68'
const skin = '#c0988c'
const hide = '#a08ca0'
const hideDark = '#685878'
const tower = '#8690bc'
const towerDark = '#4c5484'
const pale = '#e8f4ff'
const blue = '#6ab8ff'
const gold = '#d8b060'

const hailImp = () => [
  rock(0.3, hail, [0, 0.52, 0]),
  ...ringOf(6, (angle, index) => spike([Math.sin(angle) * 0.22, 0.55, Math.cos(angle) * 0.22], [Math.sin(angle) * 0.52, 0.62 + (index % 2) * 0.2, Math.cos(angle) * 0.52 - 0.05], 0.09, index % 2 ? blue : hail, 1.2)),
  spike([0, 0.72, 0], [0, 1.15, -0.1], 0.12, robe),
  ...eyes('#201040', 0.11, 0.6, 0.29, 0.09, 1),
  ...bothSides((side) => [
    limb(mirror(side, [0.14, 0.32, 0]), mirror(side, [0.26, 0.03, 0.1]), 0.06, 0.04, robeDark),
    spike(mirror(side, [0.18, 0.7, 0.12]), mirror(side, [0.42, 0.98, 0.22]), 0.06, gold),
  ]),
]

const windMonk = () => [
  part(tube(0.3, 0.6, 1.15, 7), robe, { at: [0, 0.62, 0] }),
  part(tube(0.56, 0.6, 0.16, 7), gold, { at: [0, 0.12, 0] }),
  part(tube(0.38, 0.33, 0.45, 7), robe, { at: [0, 1.4, 0] }),
  block([0.16, 1.1, 0.08], gold, [0, 0.95, 0.47], [-0.2, 0, 0]),
  orb(0.27, skin, [0, 1.86, 0.02]),
  ...eyes(robeDark, 0.1, 1.86, 0.27, 0.08, 1),
  part(tube(0.06, 0.62, 0.34, 8), robeDark, { at: [0, 2.2, 0] }),
  orb(0.1, blue, [0, 2.42, 0], [1, 1, 1], 2),
  ...bothSides((side) => [limb(mirror(side, [0.3, 1.55, 0]), mirror(side, [0.55, 1.2, 0.35]), 0.16, 0.2, robeDark), orb(0.12, skin, mirror(side, [0.56, 1.18, 0.4]))]),
  limb([0.62, 0.2, 0.45], [0.55, 2.3, 0.35], 0.05, 0.05, gold),
  sheet([[-0.25, 1.6, -0.3], [-0.95, 1.55, -0.75], [-1.5, 1.85, -1.1], [-1.05, 1.3, -0.8], [-0.35, 1.3, -0.35]], blue, 1.2),
]

const stormReindeer = () => [
  rock(0.44, hide, [0, 1.05, 0.35], [0.95, 1, 1.2]),
  rock(0.4, hideDark, [0, 1, -0.45], [0.9, 0.95, 1.4]),
  limb([0, 1.15, 0.7], [0, 1.2, 1.25], 0.26, 0.2, hide),
  rock(0.27, hide, [0, 1.18, 1.45]),
  block([0.24, 0.22, 0.48], hideDark, [0, 1.06, 1.76], [0.25, 0, 0]),
  orb(0.12, blue, [0, 0.98, 2.03], [1, 1, 1], 2.2),
  ...eyes(pale, 0.16, 1.27, 1.66, 0.09, 2.6),
  ...bothSides((side) => [
    limb(mirror(side, [0.15, 1.4, 1.35]), mirror(side, [0.55, 1.75, 0.75]), 0.07, 0.055, gold),
    limb(mirror(side, [0.55, 1.75, 0.75]), mirror(side, [0.8, 1.85, 0.05]), 0.055, 0.035, gold),
    limb(mirror(side, [0.45, 1.67, 0.9]), mirror(side, [0.85, 2.1, 0.95]), 0.045, 0.03, gold),
    limb(mirror(side, [0.68, 1.8, 0.45]), mirror(side, [1.05, 2.15, 0.35]), 0.045, 0.03, gold),
    limb(mirror(side, [0.3, 0.85, 0.55]), mirror(side, [0.34, 0.45, 1.05]), 0.12, 0.07, hideDark),
    limb(mirror(side, [0.34, 0.45, 1.05]), mirror(side, [0.34, 0.05, 1]), 0.07, 0.06, hideDark),
    limb(mirror(side, [0.3, 0.9, -0.75]), mirror(side, [0.36, 0.5, -1.35]), 0.14, 0.07, hideDark),
    limb(mirror(side, [0.36, 0.5, -1.35]), mirror(side, [0.34, 0.12, -1.6]), 0.07, 0.06, hideDark),
    sheet([mirror(side, [0.4, 1.2, 0.2]), mirror(side, [0.5, 1.3, -1]), mirror(side, [0.55, 1.2, -2.1]), mirror(side, [0.48, 1.02, -0.9])], blue, 1.3),
  ]),
  spike([0, 1.15, -0.95], [0, 1.5, -1.4], 0.16, pale),
]

const fluteHerald = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.1, 1, 0]), mirror(side, [0.16, 0.3, -0.15]), 0.08, 0.04, robeDark),
    sheet([mirror(side, [0.18, 1.75, -0.1]), mirror(side, [0.85, 2.35, -0.25]), mirror(side, [1.5, 2.5, -0.35]), mirror(side, [1.15, 2.05, -0.3]), mirror(side, [1.3, 1.75, -0.3]), mirror(side, [0.75, 1.65, -0.2])], pale),
    orb(0.09, skin, mirror(side, [0.12, 1.72, 0.55 + side * 0.25])),
    limb(mirror(side, [0.22, 1.82, 0]), mirror(side, [0.12, 1.72, 0.55 + side * 0.25]), 0.07, 0.05, blue),
  ]),
  part(tube(0.22, 0.32, 0.95, 6), blue, { at: [0, 1.45, 0] }),
  part(tube(0.34, 0.34, 0.1, 6), gold, { at: [0, 1.05, 0] }),
  orb(0.23, skin, [0, 2.12, 0.02]),
  ...eyes(robeDark, 0.09, 2.15, 0.22, 0.08, 1),
  spike([0, 2.25, -0.04], [0, 2.85, -0.35], 0.19, robe),
  limb([0, 1.98, 0.22], [0, 1.55, 1.55], 0.07, 0.07, gold, 1.3),
  part(tube(0.22, 0.07, 0.3, 7), gold, { at: [0, 1.5, 1.68], turn: [1.87, 0, 0] }),
  part(arc(0.13, 0.03, Math.PI * 2, 8), pale, { at: [0, 1.4, 2], turn: [0.3, 0, 0], glow: 1.8 }),
]

const towerGiant = () => [
  ...bothSides((side) => [
    block([0.95, 1.4, 1.1], towerDark, mirror(side, [0.75, 0.7, 0])),
    block([1.15, 0.35, 1.45], tower, mirror(side, [0.8, 0.18, 0.2])),
    block([1.1, 1.1, 1.3], towerDark, mirror(side, [1.95, 3.55, 0])),
    limb(mirror(side, [2, 3.4, 0]), mirror(side, [2.45, 2.1, 0.45]), 0.4, 0.34, tower, 1, 4),
    block([1.05, 1.2, 1.15], towerDark, mirror(side, [2.55, 1.5, 0.65])),
    ...[-0.35, 0.35].map((x) => block([0.3, 0.45, 0.35], tower, mirror(side, [2.55 + x, 0.75, 0.9]))),
    block([0.38, 0.24, 0.12], blue, mirror(side, [0.45, 4.7, 0.86]), [0, 0, side * 0.3], 2.6),
    sheet([mirror(side, [1.8, 4.15, -0.3]), mirror(side, [2.6, 4.4, -1]), mirror(side, [2.8, 3.1, -1.2]), mirror(side, [2.45, 3.45, -1.05]), mirror(side, [2.1, 2.7, -0.9])], robe),
  ]),
  block([2.6, 2.4, 1.6], tower, [0, 2.6, 0]),
  block([2.75, 0.3, 1.75], gold, [0, 1.6, 0]),
  block([0.8, 1.2, 0.14], towerDark, [0, 2.3, 0.82]),
  block([0.3, 0.6, 0.1], pale, [0, 2.45, 0.9], [0, 0, 0], 1.5),
  block([2.1, 1.5, 1.6], tower, [0, 4.55, 0]),
  block([1.3, 0.3, 0.14], towerDark, [0, 4.3, 0.82]),
  block([2.4, 0.3, 1.9], towerDark, [0, 5.4, 0]),
  ...[-0.9, 0, 0.9].flatMap((x) => [-0.7, 0.7].map((z) => block([0.55, 0.55, 0.45], tower, [x, 5.8, z]))),
]

const tornBannerKite = () => [
  limb([-1.05, 0.9, 0.55], [1.05, 0.9, 0.55], 0.07, 0.07, gold),
  ...bothSides((side) => [orb(0.12, gold, mirror(side, [1.1, 0.9, 0.55])), limb(mirror(side, [1.05, 0.9, 0.55]), mirror(side, [1.2, 0.7, 0.35]), 0.025, 0.02, blue, 1.6)]),
  ...[-2, -1, 0, 1, 2].map((step) => {
    const x = step * 0.4
    const end = -1.5 + Math.abs(step % 2) * 0.55
    const lift = 0.9 + (step % 2) * 0.12
    return sheet([[x - 0.19, 0.9, 0.55], [x + 0.19, 0.9, 0.55], [x + 0.2, lift, -0.45], [x * 1.15, 0.9 - (step % 2) * 0.1, end], [x - 0.2, lift, -0.45], [x - 0.19, 0.9, 0.55]], step % 2 ? robeDark : robe)
  }),
  part(tube(0.24, 0.24, 0.06, 6), gold, { at: [0, 0.97, 0.05] }),
  orb(0.13, pale, [0, 1.0, 0.05], [1, 0.6, 1], 1.6),
  ...eyes(pale, 0.3, 0.98, 0.44, 0.12, 2.6),
  spike([0, 0.9, 0.55], [0, 0.9, 1.0], 0.1, gold),
]

export const windsThrone = {
  swarmling: { build: hailImp, gait: { style: 'hop', height: 0.55 }, scale: 1.1, burst: { colour: blue, glow: 1.6 } },
  footman: { build: windMonk, gait: { style: 'hop', height: 0.25 } },
  charger: { build: stormReindeer, gait: { style: 'gallop', height: 0.5 } },
  shooter: { build: fluteHerald, gait: { style: 'flutter', height: 0.25, elevation: 0.3 }, wings: { root: 0.25, floor: 1.5, strength: 0.4 } },
  crusher: { build: towerGiant, gait: { style: 'stomp', height: 0.3 } },
  drifter: { build: tornBannerKite, gait: { style: 'flutter', height: 0.35, elevation: 1.5 }, wings: { root: 0.3, floor: 0.4, strength: 0.6 } },
} satisfies Partial<Record<EnemyRole, Creature>>
