import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const spriteGlow = '#8ffff0'
const spriteWing = '#ffc8ec'
const habit = '#fff0e0'
const habitShade = '#d8b8c8'
const horseCoat = '#ffd24a'
const horseDeep = '#e8862a'
const armour = '#d8e8ff'
const conch = '#ffb0d0'
const conchDeep = '#e8609a'
const piperSkin = '#60d8d0'
const coral = '#ff6fb8'
const coralDeep = '#b83c90'
const turquoise = '#2fe0d0'

const seaSprite = () => [
  orb(0.24, spriteGlow, [0, 1.05, 0], [1, 1.2, 1], 1.9),
  orb(0.17, spriteGlow, [0, 1.4, 0.1], [1, 1, 1], 1.5),
  ...eyes('#14324a', 0.08, 1.43, 0.25, 0.08, 1),
  ...bothSides((side) => [
    sheet([mirror(side, [0.12, 1.15, -0.05]), mirror(side, [0.95, 1.85, -0.3]), mirror(side, [1.05, 1.3, -0.35]), mirror(side, [0.6, 1.05, -0.2])], spriteWing, 1.3),
    sheet([mirror(side, [0.12, 1, -0.05]), mirror(side, [0.75, 0.7, -0.3]), mirror(side, [0.4, 0.45, -0.25])], spriteWing, 1.1),
    limb(mirror(side, [0.08, 1.55, 0.1]), mirror(side, [0.3, 1.95, 0]), 0.03, 0.015, coral, 1.4),
  ]),
  spike([0, 0.95, 0], [0, 0.2, -0.35], 0.18, turquoise, 1.3),
]

const pearlMonk = () => [
  part(cone(0.82, 1.9, 8), habit, { at: [0, 0.95, 0] }),
  part(tube(0.83, 0.83, 0.16, 8), coral, { at: [0, 0.12, 0] }),
  part(tube(0.3, 0.55, 0.55, 8), habitShade, { at: [0, 1.85, 0] }),
  orb(0.4, habit, [0, 2.4, -0.08]),
  orb(0.28, '#4a3060', [0, 2.34, 0.2]),
  ...eyes(spriteGlow, 0.11, 2.38, 0.46, 0.1, 3.2),
  part(arc(0.55, 0.06, Math.PI * 2, 12), '#fff8d0', { at: [0, 2.55, -0.4], glow: 1.5 }),
  orb(0.34, '#ffffff', [0, 1.45, 0.75], [1, 1, 1], 1.6),
  ...bothSides((side) => [
    limb(mirror(side, [0.4, 1.95, 0]), mirror(side, [0.62, 1.4, 0.45]), 0.2, 0.17, habit),
    limb(mirror(side, [0.62, 1.4, 0.45]), mirror(side, [0.22, 1.4, 0.75]), 0.17, 0.12, habit),
  ]),
  ...ringOf(7, (angle) => orb(0.1, coralDeep, [Math.sin(angle) * 0.46, 1.68, Math.cos(angle) * 0.4])),
]

const seahorseKnight = () => [
  limb([0, 0.9, 0], [0, 1.9, 0.15], 0.34, 0.45, horseCoat, 1, 7),
  limb([0, 1.9, 0.15], [0, 2.7, 0.55], 0.45, 0.26, horseCoat, 1, 7),
  orb(0.36, horseCoat, [0, 2.8, 0.65], [0.9, 0.9, 1.1]),
  limb([0, 2.75, 0.85], [0, 2.45, 1.55], 0.17, 0.11, horseDeep),
  ...eyes('#ffffff', 0.27, 2.92, 0.85, 0.13, 3),
  ...[0, 1, 2, 3].map((index) => spike([0, 3 - index * 0.45, 0.35 - index * 0.2], [0, 3.35 - index * 0.45, -0.25 - index * 0.2], 0.15, horseDeep)),
  limb([0, 0.95, 0], [0, 0.35, -0.55], 0.33, 0.2, horseCoat),
  limb([0, 0.35, -0.55], [0, 0.14, 0.2], 0.2, 0.14, horseDeep),
  part(arc(0.32, 0.12, Math.PI * 1.4, 8), horseDeep, { at: [0, 0.45, 0.3], turn: [0, Math.PI / 2, 0] }),
  ...[1.25, 1.6, 1.95].map((y) => block([0.55, 0.14, 0.2], armour, [0, y, 0.42])),
  limb([0.55, 1.6, -0.3], [0.75, 1.9, 2.3], 0.08, 0.06, armour),
  spike([0.75, 1.9, 2.3], [0.8, 1.96, 3.05], 0.17, spriteGlow, 2),
  part(tube(0.5, 0.5, 0.12, 6), turquoise, { at: [-0.55, 1.7, 0.45], turn: [Math.PI / 2, 0, 0] }),
  orb(0.14, '#ffffff', [-0.55, 1.7, 0.56], [1, 1, 1], 1.8),
]

const conchPiper = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.22, 0.95, 0]), mirror(side, [0.32, 0.08, 0.05]), 0.15, 0.1, piperSkin),
    sheet([mirror(side, [0.3, 0.1, -0.05]), mirror(side, [0.65, 0.03, 0.45]), mirror(side, [0.15, 0.03, 0.5])], piperSkin),
  ]),
  orb(0.45, piperSkin, [0, 1.25, 0], [0.85, 1.1, 0.8]),
  orb(0.34, piperSkin, [0, 2, 0.12]),
  ...eyes('#ffffff', 0.13, 2.08, 0.42, 0.11, 3),
  sheet([[0, 2.3, 0], [-0.55, 2.65, -0.25], [0, 2.85, -0.35], [0.55, 2.65, -0.25]], coral, 1.2),
  limb([0, 1.85, 0.4], [0.35, 2.05, 1], 0.07, 0.16, conch),
  limb([0.35, 2.05, 1], [1.05, 2.45, 0.9], 0.16, 0.45, conch, 1, 7),
  ...[0.45, 0.72].map((share) => spike([0.35 + share * 0.7, 2.25 + share * 0.45, 0.9], [0.25 + share * 0.7, 2.75 + share * 0.55, 0.7], 0.14, conchDeep)),
  orb(0.28, '#fff0a0', [1.1, 2.48, 0.9], [0.5, 1, 1], 2.2),
  ...bothSides((side) => [limb(mirror(side, [0.36, 1.6, 0]), mirror(side, [0.3, 1.85, 0.6]), 0.11, 0.08, piperSkin)]),
  part(cone(0.5, 0.75, 7), conchDeep, { at: [0, 0.95, -0.3], turn: [-0.5, 0, 0] }),
]

const branch = (side: number, from: [number, number, number], to: [number, number, number], radius: number) => [
  limb(mirror(side, from), mirror(side, to), radius, radius * 0.6, coral),
  orb(radius * 0.85, '#ffd0e8', mirror(side, to), [1, 1, 1], 1.3),
]

const coralGolem = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 1.7, 0]), mirror(side, [0.8, 0.1, 0.1]), 0.4, 0.5, coralDeep, 1, 6),
    limb(mirror(side, [0.9, 3, 0]), mirror(side, [2, 2.3, 0.3]), 0.42, 0.34, coralDeep),
    limb(mirror(side, [2, 2.3, 0.3]), mirror(side, [2.1, 1, 0.8]), 0.34, 0.5, coral),
    rock(0.55, coralDeep, mirror(side, [2.1, 0.85, 0.85])),
    ...branch(side, [1, 3.3, -0.2], [1.9, 4.6, -0.4], 0.24),
    ...branch(side, [1.45, 3.95, -0.3], [1.3, 4.9, -0.1], 0.16),
    ...branch(side, [0.4, 3.6, -0.5], [0.75, 5.2, -0.8], 0.2),
    ...branch(side, [2, 2.4, 0.2], [2.75, 3.1, 0], 0.16),
  ]),
  rock(1.15, coral, [0, 2.45, 0], [1.05, 1.1, 0.9]),
  orb(0.5, turquoise, [0, 2.35, 0.85], [1, 1.1, 0.7], 2.2),
  rock(0.5, coralDeep, [0, 3.55, 0.35]),
  ...eyes(spriteGlow, 0.2, 3.6, 0.82, 0.18, 3.4),
  ...ringOf(5, (angle) => band(0.14, 0.06, turquoise, [Math.sin(angle) * 0.85, 1.75, Math.cos(angle) * 0.75], 1.4)),
]

export const coralCathedral = {
  swarmling: { build: seaSprite, gait: { style: 'flutter', height: 0.3, elevation: 0.3 }, wings: { root: 0.15, floor: 0.4, strength: 1 } },
  footman: { build: pearlMonk, gait: { style: 'hop', height: 0.3 } },
  charger: { build: seahorseKnight, gait: { style: 'gallop', height: 0.55 }, scale: 0.9 },
  shooter: { build: conchPiper, gait: { style: 'hop', height: 0.45 } },
  crusher: { build: coralGolem, gait: { style: 'stomp', height: 0.4 }, scale: 0.9 },
} satisfies Partial<Record<EnemyRole, Creature>>
