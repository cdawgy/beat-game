import { arc, bothSides, cone, part } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const orange = '#ff9a2a'
const gold = '#ffd24a'
const purple = '#a03cff'
const impHide = '#e8532a'
const robe = '#8a2a4a'
const robeDark = '#4e1838'
const charcoal = '#76505e'
const obsidian = '#573a52'
const hornColour = '#f0dca0'

const flame = (at: [number, number, number], size: number) => {
  const [x, y, z] = at
  return [
    spike(at, [x, y + size * 2.4, z - size * 0.8], size, orange, 1.5, 5),
    spike([x, y, z + size * 0.3], [x, y + size * 1.4, z], size * 0.55, gold, 1.8, 5),
  ]
}

const fireImp = () => [
  orb(0.28, impHide, [0, 0.45, 0]),
  orb(0.34, impHide, [0, 0.85, 0.1], [1, 1, 1], 1.2),
  ...eyes(gold, 0.14, 0.9, 0.42, 0.13, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.18, 1.05, 0.08]), mirror(side, [0.45, 1.5, -0.1]), 0.11, hornColour, 1.2),
    block([0.14, 0.3, 0.18], charcoal, mirror(side, [0.16, 0.14, 0])),
    sheet([mirror(side, [0.18, 0.65, -0.15]), mirror(side, [0.95, 1.05, -0.3]), mirror(side, [0.75, 0.6, -0.45]), mirror(side, [0.45, 0.5, -0.4])], purple, 1.2),
  ]),
  limb([0, 0.35, -0.2], [0, 0.3, -0.75], 0.08, 0.06, impHide),
  limb([0, 0.3, -0.75], [0.25, 0.75, -1], 0.06, 0.04, impHide),
  ...flame([0.25, 0.72, -1], 0.17),
]

const emberCultist = () => [
  part(cone(0.72, 1.55, 6), robe, { at: [0, 0.78, 0] }),
  band(0.66, 0.06, gold, [0, 0.14, 0], 1.3),
  part(cone(0.55, 0.5, 6), robeDark, { at: [0, 1.45, 0] }),
  orb(0.36, robeDark, [0, 1.85, -0.05]),
  part(cone(0.42, 0.85, 6), robe, { at: [0, 2.25, -0.2], turn: [-0.45, 0, 0] }),
  block([0.42, 0.52, 0.14], gold, [0, 1.82, 0.3], [0, 0, 0], 1.15),
  ...eyes('#ff5a1f', 0.11, 1.9, 0.39, 0.11, 3.2),
  block([0.14, 0.9, 0.06], orange, [0, 0.95, 0.52], [-0.35, 0, 0], 1.7),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.4, 0]), mirror(side, [0.8, 1.25, 0.45]), 0.16, 0.2, robeDark),
    spike(mirror(side, [0.35, 1.6, -0.1]), mirror(side, [0.8, 2.05, -0.3]), 0.13, gold),
  ]),
  ...flame([0.85, 1.35, 0.5], 0.22),
  spike([-0.82, 1.2, 0.5], [-0.95, 1.9, 0.9], 0.08, '#eef4ff', 1.3),
]

const hellhound = () => [
  orb(0.62, charcoal, [0, 1.1, -0.45], [0.85, 0.85, 1.5]),
  orb(0.72, obsidian, [0, 1.3, 0.35], [1.05, 1, 0.95]),
  orb(0.45, charcoal, [0, 1.6, 1.15], [1, 0.9, 1.05]),
  block([0.42, 0.28, 0.65], obsidian, [0, 1.52, 1.68]),
  block([0.34, 0.12, 0.55], orange, [0, 1.33, 1.65], [0.18, 0, 0], 2.2),
  ...eyes(gold, 0.23, 1.76, 1.52, 0.17, 3.4),
  ...flame([0, 1.85, 0.75], 0.32),
  ...flame([0, 1.9, 0.2], 0.3),
  ...flame([0, 1.6, -0.45], 0.24),
  block([0.08, 0.08, 1.2], orange, [-0.5, 1.2, -0.4], [0, 0.25, 0], 2.4),
  block([0.08, 0.08, 1.2], orange, [0.5, 1.2, -0.4], [0, -0.25, 0], 2.4),
  limb([0, 1.25, -1.3], [0, 1.6, -2], 0.14, 0.08, charcoal),
  ...flame([0, 1.55, -2], 0.22),
  ...bothSides((side) => [
    spike(mirror(side, [0.26, 1.9, 1.05]), mirror(side, [0.5, 2.45, 0.8]), 0.16, charcoal),
    limb(mirror(side, [0.5, 1.15, 0.5]), mirror(side, [0.62, 0.1, 0.8]), 0.24, 0.14, charcoal),
    limb(mirror(side, [0.42, 1, -0.95]), mirror(side, [0.55, 0.1, -1.1]), 0.22, 0.13, charcoal),
    block([0.3, 0.16, 0.38], orange, mirror(side, [0.62, 0.08, 0.88]), [0, 0, 0], 1.6),
    block([0.28, 0.16, 0.34], orange, mirror(side, [0.55, 0.08, -1.05]), [0, 0, 0], 1.6),
  ]),
]

const whelpWing = (side: number) => [
  sheet([mirror(side, [0.35, 1.5, 0.3]), mirror(side, [1.3, 1.9, 0.6]), mirror(side, [2.45, 1.65, -0.05]), mirror(side, [1.8, 1.55, -0.3]), mirror(side, [1.75, 1.5, -0.95]), mirror(side, [1.15, 1.48, -0.55]), mirror(side, [0.4, 1.4, -0.65])], purple, 1.25),
  limb(mirror(side, [0.35, 1.55, 0.3]), mirror(side, [1.3, 1.93, 0.62]), 0.1, 0.08, orange),
  limb(mirror(side, [1.3, 1.93, 0.62]), mirror(side, [2.45, 1.67, -0.05]), 0.08, 0.03, orange),
]

const drakeWhelp = () => [
  orb(0.5, orange, [0, 1.15, -0.1], [0.95, 0.95, 1.35]),
  orb(0.36, gold, [0, 0.95, 0.2], [1, 0.8, 1.35]),
  limb([0, 1.3, 0.35], [0, 1.85, 0.9], 0.28, 0.2, orange),
  orb(0.38, orange, [0, 2, 1.02], [1, 0.9, 1.1]),
  block([0.3, 0.22, 0.45], impHide, [0, 1.9, 1.5]),
  orb(0.13, gold, [0, 1.85, 1.75], [1, 1, 1], 2.8),
  ...eyes('#ffffff', 0.2, 2.12, 1.33, 0.13, 2.4),
  limb([0, 1.05, -0.65], [0, 0.8, -1.4], 0.24, 0.12, orange),
  limb([0, 0.8, -1.4], [0, 1.05, -1.95], 0.12, 0.05, orange),
  spike([0, 1.03, -1.9], [0, 1.3, -2.35], 0.18, purple, 1.5),
  ...[-0.6, -0.15, 0.3].map((z) => spike([0, 1.55, z], [0, 1.95, z - 0.25], 0.11, purple, 1.4)),
  ...bothSides((side) => [
    ...whelpWing(side),
    spike(mirror(side, [0.2, 2.25, 0.9]), mirror(side, [0.45, 2.7, 0.45]), 0.1, hornColour, 1.2),
    limb(mirror(side, [0.3, 0.9, 0.2]), mirror(side, [0.45, 0.25, 0.4]), 0.14, 0.09, impHide),
    limb(mirror(side, [0.3, 0.9, -0.45]), mirror(side, [0.45, 0.25, -0.5]), 0.15, 0.09, impHide),
  ]),
]

const crack = (at: [number, number, number], length: number, turn: [number, number, number]) => block([0.14, length, 0.13], orange, at, turn, 1.9)

const lavaGolem = () => [
  rock(0.95, obsidian, [0, 1.6, 0]),
  rock(1.5, charcoal, [0, 2.75, -0.15], [1.2, 0.95, 0.95]),
  orb(0.52, orange, [0, 2.6, 1.15], [1, 1.1, 0.7], 2),
  rock(0.68, obsidian, [0, 3.85, 0.65]),
  block([0.7, 0.14, 0.2], orange, [0, 3.62, 1.1], [0, 0, 0], 2),
  ...eyes(gold, 0.26, 3.95, 1.24, 0.22, 3.4),
  crack([0.6, 3.05, 1.2], 1, [0, 0, 0.8]),
  crack([-0.7, 2.4, 1.2], 1.1, [0, 0, -0.55]),
  crack([0.5, 3.85, -0.4], 1.5, [1.45, 0.5, 0]),
  crack([-0.6, 3.9, -0.5], 1.3, [1.45, -0.7, 0]),
  crack([0, 3.6, -1.35], 1.2, [-0.7, 0, 0.25]),
  ...flame([0, 3.8, -0.95], 0.36),
  ...bothSides((side) => [
    rock(0.55, charcoal, mirror(side, [0.8, 0.55, 0]), [1, 1.15, 1]),
    part(arc(0.5, 0.09, Math.PI * 2, 6), orange, { at: mirror(side, [0.8, 1.1, 0]), turn: [Math.PI / 2, 0, 0], glow: 2.4 }),
    rock(0.85, obsidian, mirror(side, [1.85, 3.25, 0])),
    orb(0.4, orange, mirror(side, [2.05, 2.45, 0.3]), [1, 1.2, 1], 2.2),
    rock(0.6, charcoal, mirror(side, [2.3, 1.75, 0.55])),
    rock(0.82, obsidian, mirror(side, [2.35, 0.85, 1.05])),
    crack(mirror(side, [2.35, 1, 1.8]), 0.85, [0, 0, side * 0.7]),
    crack(mirror(side, [1.9, 4, 0.1]), 0.9, [1.5, side * 0.7, 0]),
    spike(mirror(side, [1.95, 3.8, -0.3]), mirror(side, [2.55, 4.9, -0.6]), 0.3, charcoal),
  ]),
]

export const caldera = {
  swarmling: { build: fireImp, gait: { style: 'hop', height: 0.75 } },
  footman: { build: emberCultist, gait: { style: 'hover', height: 0.12 } },
  charger: { build: hellhound, gait: { style: 'gallop', height: 0.6 } },
  shooter: { build: drakeWhelp, gait: { style: 'flutter', height: 0.35, elevation: 0.8 }, wings: { root: 0.5, floor: 1.35, strength: 1 } },
  crusher: { build: lavaGolem, gait: { style: 'stomp', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
