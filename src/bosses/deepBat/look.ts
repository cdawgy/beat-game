import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const fur = '#8a70d0'
const furShade = '#5a46a0'
const skin = '#e0c0f4'
const paleFur = '#c4a4ee'
const ear = '#ff9ccc'
const membraneColour = '#6a44b8'
const membraneInner = '#8a5ad8'
const vein = '#4ad8ff'
const bone = '#e8e0ff'

const finger = (side: number, from: [number, number, number], to: [number, number, number]) => [
  limb(mirror(side, from), mirror(side, to), 0.17, 0.08, furShade),
  limb(mirror(side, [from[0], from[1] + 0.12, from[2]]), mirror(side, [to[0], to[1] + 0.08, to[2]]), 0.06, 0.03, vein, 2),
]

const wing = (side: number) => [
  sheet([mirror(side, [1, 3.4, 0.1]), mirror(side, [3.8, 5, 0.5]), mirror(side, [7.6, 4.3, -0.4]), mirror(side, [6, 3.7, -1]), mirror(side, [6.1, 3.3, -2.2]), mirror(side, [4.3, 3.2, -1.7]), mirror(side, [3.8, 2.7, -3]), mirror(side, [2.3, 2.8, -1.9]), mirror(side, [0.8, 2.3, -1.9])], membraneColour),
  sheet([mirror(side, [1, 3.45, 0.1]), mirror(side, [3.8, 5.03, 0.45]), mirror(side, [3.5, 3.9, -1]), mirror(side, [2, 3.2, -1.2])], membraneInner),
  limb(mirror(side, [0.9, 3.4, 0]), mirror(side, [3.8, 5.05, 0.5]), 0.36, 0.24, fur),
  limb(mirror(side, [3.8, 5.05, 0.5]), mirror(side, [7.6, 4.35, -0.4]), 0.22, 0.05, fur),
  ...finger(side, [3.8, 5.05, 0.5], [6.1, 3.35, -2.2]),
  ...finger(side, [3.8, 5.05, 0.5], [3.8, 2.75, -3]),
  spike(mirror(side, [3.8, 5.05, 0.6]), mirror(side, [4, 6, 0.9]), 0.2, bone, 1.2),
  ...[[4.8, 3.9, -0.7], [5.6, 4, -0.9], [3, 3.4, -1.3]].map((at) => orb(0.15, vein, mirror(side, at as [number, number, number]), [1, 1, 1], 2.4)),
]

const headParts = () => [
  rock(1.15, paleFur, [0, 4.2, 1.05], [1.05, 0.95, 1]),
  rock(0.55, skin, [0, 3.95, 2], [1, 0.8, 0.9]),
  spike([0, 4.05, 2.4], [0, 4.85, 2.55], 0.3, ear, 1, 4),
  block([0.9, 0.4, 0.25], '#241848', [0, 3.55, 2.15]),
  orb(0.24, vein, [0, 3.5, 2.22], [1.4, 0.7, 0.5], 3),
  ...bothSides((side) => [
    block([0.6, 0.12, 0.14], furShade, mirror(side, [0.52, 4.45, 2.12]), [0, side * 0.25, side * 0.35]),
    block([0.45, 0.07, 0.08], bone, mirror(side, [0.52, 4.25, 2.2]), [0, side * 0.25, side * 0.2], 1.4),
    spike(mirror(side, [0.32, 3.55, 2.05]), mirror(side, [0.4, 2.85, 2.25]), 0.15, bone, 1.2),
  ]),
]

const head = () => headParts().map((piece) => piece.translate(0, -4.1, -1.05).scale(1.4, 1.4, 1.4).translate(0, 4.3, 1.3))

const deepBat = () => [
  ...bothSides((side) => [
    ...joint(sided('wing', side), wing(side)),
    ...joint('feet', [
      limb(mirror(side, [0.7, 1.9, -0.3]), mirror(side, [1, 0.5, 0.1]), 0.35, 0.2, furShade),
      ...[-0.25, 0.05, 0.35].map((offset) => spike(mirror(side, [1 + offset * 0.6, 0.5, 0.15]), mirror(side, [1 + offset * 1.4, 0.05, 0.75]), 0.12, bone)),
    ]),
    ...joint(sided('ear', side), [
      sheet([mirror(side, [0.25, 5.2, 1.9]), mirror(side, [0.55, 7.2, 1.2]), mirror(side, [1.9, 8.9, 0.2]), mirror(side, [2.3, 7.1, 0.9]), mirror(side, [1.85, 5, 1.8])], paleFur),
      sheet([mirror(side, [0.6, 5.45, 2]), mirror(side, [0.8, 7, 1.4]), mirror(side, [1.75, 8.3, 0.65]), mirror(side, [2, 6.95, 1.2]), mirror(side, [1.6, 5.4, 1.95])], ear, 1.25),
    ]),
  ]),
  rock(1.55, fur, [0, 2.7, -0.3], [0.95, 1.15, 0.9]),
  rock(1, skin, [0, 2.45, 0.6], [0.95, 1.05, 0.7]),
  ...ringOf(9, (angle) => spike([Math.sin(angle) * 0.9, 3.6, Math.cos(angle) * 0.7 + 0.2], [Math.sin(angle) * 1.75, 3.2, Math.cos(angle) * 1.4 + 0.2], 0.4, furShade, 1, 4)),
  ...joint('head', head()),
  ...joint('voice', [0.75, 1.2, 1.65].map((radius, index) => part(arc(radius, 0.08, Math.PI * 0.55, 7), vein, { at: [0, 3.5, 3.1 + index * 0.55 - radius], turn: [Math.PI / 2, -Math.PI * 0.225, 0], glow: 2.2 - index * 0.4 }))),
  part(tube(0.3, 0.55, 0.9, 6), furShade, { at: [0, 1.4, -0.7], turn: [0.6, 0, 0] }),
  spike([0, 1.3, -1.1], [0, 0.6, -2.4], 0.35, furShade),
]

export const look: Creature = { build: deepBat, gait: { style: 'flutter', height: 0.35 }, wings: { root: 1.2, floor: 2, strength: 0.28 }, burst: { colour: vein, glow: 2 }, rig }
