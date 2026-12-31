import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const lime = '#c6ff4a'
const pink = '#ff7ad8'
const cyan = '#70e0ff'
const cream = '#f0e8d0'
const orange = '#ffa850'
const fur = '#d0c8e0'
const furDark = '#948cac'
const night = '#1c1830'
const skin = '#b88468'
const steel = '#8890b4'

const cableBat = () => [
  rock(0.24, night, [0, 0.72, 0]),
  orb(0.19, furDark, [0, 0.95, 0.16]),
  ...eyes(lime, 0.1, 0.98, 0.33, 0.11, 3.4),
  ...bothSides((side) => [
    spike(mirror(side, [0.12, 1.08, 0.15]), mirror(side, [0.28, 1.42, 0.08]), 0.08, furDark),
    sheet([mirror(side, [0.16, 0.8, 0]), mirror(side, [0.62, 1.15, 0]), mirror(side, [1.02, 0.86, -0.08]), mirror(side, [0.7, 0.8, -0.1]), mirror(side, [0.55, 0.5, -0.1]), mirror(side, [0.16, 0.6, -0.05])], pink, 1.2),
    limb(mirror(side, [0.16, 0.8, 0.02]), mirror(side, [0.62, 1.15, 0.02]), 0.035, 0.025, night),
  ]),
  limb([0, 0.56, -0.12], [0.18, 0.28, -0.45], 0.035, 0.035, lime, 1.5),
  limb([0.18, 0.28, -0.45], [-0.08, 0.2, -0.8], 0.035, 0.035, lime, 1.5),
  block([0.2, 0.14, 0.2], cream, [-0.1, 0.2, -0.88]),
  ...bothSides((side) => [block([0.035, 0.035, 0.16], steel, [-0.1 + side * 0.05, 0.2, -1.04], [0, 0, 0], 1.6)]),
]

const roofLookout = () => [
  ...bothSides((side) => [
    block([0.22, 0.75, 0.26], night, mirror(side, [0.17, 0.38, 0])),
    block([0.26, 0.16, 0.42], cream, mirror(side, [0.17, 0.08, 0.07]), [0, 0, 0], 1.15),
    limb(mirror(side, [0.4, 1.6, 0]), mirror(side, [0.55, 1.35, 0.35]), 0.12, 0.1, orange),
    limb(mirror(side, [0.55, 1.35, 0.35]), mirror(side, [0.18, 1.85, 0.45]), 0.09, 0.07, skin),
    part(tube(0.11, 0.14, 0.36, 7), night, { at: mirror(side, [0.13, 1.92, 0.56]), turn: [Math.PI / 2, 0, 0] }),
    orb(0.09, cyan, mirror(side, [0.13, 1.92, 0.75]), [1, 1, 0.5], 3),
  ]),
  block([0.68, 0.8, 0.4], orange, [0, 1.25, 0]),
  block([0.7, 0.14, 0.42], cyan, [0, 1.3, 0], [0, 0, 0], 1.4),
  orb(0.3, skin, [0, 1.93, 0]),
  part(tube(0.28, 0.33, 0.24, 8), lime, { at: [0, 2.2, -0.02], glow: 1.3 }),
  block([0.34, 0.06, 0.4], lime, [0, 2.12, -0.38], [-0.15, 0, 0], 1.3),
  limb([0.28, 1.4, -0.28], [0.45, 3, -0.4], 0.03, 0.02, steel),
  orb(0.11, pink, [0.45, 3.05, -0.4], [1, 1, 1], 2.8),
]

const motoGoat = () => [
  ...[1.15, -1.1].flatMap((z) => [
    part(tube(0.55, 0.55, 0.3, 10), night, { at: [0, 0.55, z], turn: [0, 0, Math.PI / 2] }),
    part(arc(0.4, 0.07, Math.PI * 2, 10), lime, { at: [0, 0.55, z], turn: [0, Math.PI / 2, 0], glow: 1.6 }),
    part(tube(0.12, 0.12, 0.45, 6), steel, { at: [0, 0.55, z], turn: [0, 0, Math.PI / 2] }),
  ]),
  rock(0.52, fur, [0, 1.15, -0.35], [0.9, 0.85, 1.55]),
  block([0.7, 0.34, 1.6], pink, [0, 0.82, -0.05]),
  block([0.6, 0.18, 0.65], night, [0, 1.62, -0.5]),
  ...bothSides((side) => [
    limb(mirror(side, [0.2, 0.55, 1.15]), mirror(side, [0.28, 1.2, 0.75]), 0.08, 0.08, steel),
    limb(mirror(side, [0.45, 0.85, -0.6]), mirror(side, [0.45, 0.6, -1.7]), 0.13, 0.11, steel),
    limb(mirror(side, [0.14, 1.65, 1.05]), mirror(side, [0.75, 1.95, 0.55]), 0.11, 0.07, cream),
    spike(mirror(side, [0.75, 1.95, 0.55]), mirror(side, [1.1, 1.9, 0.05]), 0.08, cream, 1.2),
    spike(mirror(side, [0.25, 1.45, 1.2]), mirror(side, [0.7, 1.3, 1]), 0.1, furDark),
  ]),
  limb([0, 1.15, 0.45], [0, 1.45, 1.05], 0.3, 0.2, fur),
  block([0.44, 0.42, 0.6], fur, [0, 1.42, 1.32], [0.3, 0, 0]),
  block([0.34, 0.26, 0.3], furDark, [0, 1.26, 1.66], [0.3, 0, 0]),
  orb(0.14, lime, [0, 1.08, 1.75], [1, 1, 0.8], 3),
  ...eyes(orange, 0.2, 1.55, 1.63, 0.11, 3.2),
  spike([0, 1.12, 1.45], [0, 0.72, 1.5], 0.1, furDark),
  orb(0.14, cyan, [0, 0.62, -1.75], [1, 0.8, 1.6], 2.6),
]

const kiteCutter = () => [
  sheet([[0, 2.5, -0.55], [0, 3.55, -0.7], [1.15, 2.5, -0.55], [0, 1.45, -0.4], [-1.15, 2.5, -0.55], [0, 3.55, -0.7]], cyan, 1.2),
  sheet([[0, 2.5, -0.52], [0, 3.1, -0.6], [0.66, 2.5, -0.52], [0, 1.9, -0.42], [-0.66, 2.5, -0.52], [0, 3.1, -0.6]], pink, 1.4),
  limb([0, 3.55, -0.68], [0, 1.45, -0.38], 0.035, 0.035, cream),
  limb([-1.15, 2.5, -0.52], [1.15, 2.5, -0.52], 0.035, 0.035, cream),
  limb([0, 1.45, -0.4], [0.35, 0.8, -0.85], 0.025, 0.025, cream),
  ...[0.25, 0.65].map((along) => block([0.24, 0.12, 0.06], lime, [0.35 * along, 1.45 - 0.65 * along, -0.4 - 0.45 * along], [0, 0, along * 3], 1.8)),
  part(tube(0.17, 0.23, 0.55, 6), lime, { at: [0, 1.28, 0.05] }),
  orb(0.22, skin, [0, 1.75, 0.08]),
  ...eyes(night, 0.09, 1.77, 0.29, 0.08, 1),
  part(tube(0.12, 0.25, 0.14, 8), pink, { at: [0, 1.96, 0.06] }),
  ...bothSides((side) => [
    limb(mirror(side, [0.13, 1.05, 0.05]), mirror(side, [0.22, 0.45, 0.2]), 0.07, 0.05, night),
    block([0.15, 0.09, 0.28], cream, mirror(side, [0.23, 0.4, 0.26])),
    limb(mirror(side, [0.2, 1.45, 0.08]), mirror(side, [0.55, 1.25, 0.45]), 0.07, 0.05, lime),
    spike(mirror(side, [0.55, 1.25, 0.45]), mirror(side, [0.85, 1.35, 1.15]), 0.07, steel, 1.8),
  ]),
]

const cone = (side: number, x: number, y: number, size: number, hex: string) => [
  part(tube(size, size, 0.14, 10), night, { at: [side * x, y, 0.82], turn: [Math.PI / 2, 0, 0] }),
  part(arc(size * 0.82, 0.08, Math.PI * 2, 10), hex, { at: [side * x, y, 0.92], glow: 1.8 }),
  orb(size * 0.34, steel, [side * x, y, 0.92], [1, 1, 0.6]),
]

const speakerWall = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.75, 1.1, 0]), mirror(side, [0.95, 0.25, 0.1]), 0.36, 0.3, night),
    block([0.9, 0.34, 1.15], steel, mirror(side, [1, 0.17, 0.2])),
    block([1.5, 1.6, 1.35], furDark, mirror(side, [0.8, 1.95, 0])),
    ...cone(side, 0.8, 1.95, 0.6, lime),
    limb(mirror(side, [1.6, 2.7, 0]), mirror(side, [2.25, 1.8, 0.4]), 0.17, 0.17, night),
    limb(mirror(side, [2.25, 1.8, 0.4]), mirror(side, [2.1, 0.95, 0.95]), 0.17, 0.17, pink, 1.3),
    block([0.55, 0.55, 0.55], steel, mirror(side, [2.08, 0.82, 1.02]), [0, 0.3, 0]),
    ...cone(side, 0.5, 4.3, 0.34, pink),
  ]),
  block([2.9, 1.25, 1.3], pink, [0, 3.38, 0]),
  ...eyes(lime, 0.72, 3.5, 0.72, 0.42, 3.2),
  block([1.5, 0.18, 0.1], night, [0, 3, 0.68]),
  block([2.1, 0.9, 1.15], furDark, [0, 4.35, -0.05]),
  block([1.2, 0.45, 0.8], orange, [-0.35, 5.02, -0.1], [0, 0.2, 0.08]),
  limb([0.75, 4.75, -0.2], [1.4, 5.8, -0.4], 0.06, 0.04, steel),
  orb(0.17, cyan, [1.4, 5.85, -0.4], [1, 1, 1], 3),
]

export const stackedHouses = {
  swarmling: { build: cableBat, gait: { style: 'flutter', height: 0.3, elevation: 0.45 }, wings: { root: 0.2, floor: 0.45, strength: 1.3 } },
  footman: { build: roofLookout, gait: { style: 'hop', height: 0.4 } },
  charger: { build: motoGoat, gait: { style: 'gallop', height: 0.25 } },
  shooter: { build: kiteCutter, gait: { style: 'flutter', height: 0.35, elevation: 0.4 } },
  crusher: { build: speakerWall, gait: { style: 'stomp', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
