import type { Creature } from '../../scene/creatures/creature'
import { bothSides } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const scale = '#8a3ad8'
const scaleDark = '#4c1f85'
const wingSkin = '#e04fc0'
const wingInner = '#ff7a3a'
const hornColour = '#f0dca0'
const fire = '#ff9a2a'
const whiteFire = '#ffd24a'

const wing = (side: number) => {
  const shoulder = mirror(side, [1.1, 3.6, 0.8])
  const elbow = mirror(side, [3.6, 5, 1.7])
  const wrist = mirror(side, [6.2, 4.7, 1.2])
  const tip = mirror(side, [9, 4, -1.2])
  const fingers = [mirror(side, [6.9, 3.8, -3.2]), mirror(side, [4.4, 3.6, -3.7])]
  return [
    sheet([elbow, shoulder, wrist, tip, mirror(side, [7, 3.9, -1.7]), fingers[0], mirror(side, [5, 3.6, -2]), fingers[1], mirror(side, [2.8, 3.4, -1.9]), mirror(side, [1, 3, -1.9]), shoulder], wingSkin, 1.1),
    sheet([mirror(side, [3.6, 4.93, 1.4]), mirror(side, [1.6, 3.62, 0.5]), mirror(side, [6, 4.65, 0.9]), mirror(side, [5.2, 3.75, -1.3]), mirror(side, [2.6, 3.55, -0.9])], wingInner, 1.25),
    limb(shoulder, elbow, 0.34, 0.26, scaleDark),
    limb(elbow, wrist, 0.26, 0.2, scaleDark),
    limb(wrist, tip, 0.2, 0.05, scaleDark),
    limb(wrist, fingers[0], 0.14, 0.04, scaleDark),
    limb(wrist, fingers[1], 0.14, 0.04, scaleDark),
    spike(wrist, mirror(side, [6.5, 5.6, 2.3]), 0.24, hornColour, 1.3),
    orb(0.18, whiteFire, tip, [1, 1, 1], 2.6),
  ]
}

const leg = (side: number, z: number) => [
  rock(0.7, scale, mirror(side, [1.15, 1.9, z])),
  limb(mirror(side, [1.3, 1.8, z]), mirror(side, [1.55, 0.3, z + 0.3]), 0.42, 0.3, scaleDark),
  ...[-0.3, 0, 0.3].map((spread) => spike(mirror(side, [1.55 + spread, 0.25, z + 0.4]), mirror(side, [1.55 + spread * 1.8, 0.05, z + 1.35]), 0.16, hornColour, 1.2)),
]

const dragon = () => [
  rock(1.5, scale, [0, 2.6, -0.2], [1, 0.95, 1.7]),
  rock(1.15, scaleDark, [0, 2.95, 1.3], [1.15, 1, 1]),
  rock(1, whiteFire, [0, 1.95, 0.8], [0.9, 0.8, 1.7], 1.2),
  orb(0.5, fire, [0, 2.6, 2.4], [1, 1.1, 0.7], 2.6),
  ...joint('neck', [limb([0, 3, 1.8], [0, 4.6, 2.9], 0.85, 0.6, scale), limb([0, 4.6, 2.9], [0, 5.1, 3.9], 0.6, 0.5, scale)]),
  ...joint('head', [rock(0.95, scale, [0, 5.25, 4.3], [1.05, 0.85, 1.1]), block([0.95, 0.42, 1.5], scale, [0, 5.3, 5.4], [0.08, 0, 0]), ...eyes(whiteFire, 0.55, 5.6, 5, 0.34, 3.8)]),
  ...joint('jaw', [block([0.75, 0.24, 1.35], scaleDark, [0, 4.6, 5.25], [0.3, 0, 0]), orb(0.36, fire, [0, 4.9, 5.2], [1, 0.7, 1.7], 2.8), orb(0.24, whiteFire, [0, 4.85, 5.85], [1, 0.8, 1.3], 3)]),
  ...joint('tail', [limb([0, 2.5, -2.2], [0, 1.9, -4.2], 0.85, 0.5, scale)]),
  ...joint('tailTip', [limb([0, 1.9, -4.2], [0.9, 1.4, -5.8], 0.5, 0.26, scaleDark), limb([0.9, 1.4, -5.8], [2.3, 1.5, -6.5], 0.26, 0.12, scaleDark), spike([2.2, 1.5, -6.45], [4, 1.7, -7.1], 0.65, fire, 1.8)]),
  ...joint('tail', [-4, -3].map((z) => spike([0, 3.9 - (-z - 1) * 0.55, z], [0, 5.1 - (-z - 1) * 0.6, z - 0.7], 0.32, hornColour, 1.2))),
  ...[-2, -1.1, -0.2, 0.7].map((z) => spike([0, 3.9 - Math.max(0, -z - 1) * 0.55, z], [0, 5.1 - Math.max(0, -z - 1) * 0.6, z - 0.7], 0.32, hornColour, 1.2)),
  ...joint('neck', [spike([0, 4.4, 2.2], [0, 5.5, 1.5], 0.3, hornColour, 1.2), spike([0, 5.3, 3], [0, 6.4, 2.3], 0.26, hornColour, 1.2)]),
  ...joint('head', [spike([0, 5.55, 5.9], [0, 6.2, 5.75], 0.18, hornColour, 1.2)]),
  ...bothSides((side) => [
    ...joint('head', [
      limb(mirror(side, [0.55, 5.85, 4]), mirror(side, [1.45, 6.9, 2.9]), 0.34, 0.2, hornColour, 1.2),
      spike(mirror(side, [1.45, 6.9, 2.9]), mirror(side, [1.6, 7.9, 1.5]), 0.22, whiteFire, 1.5),
      spike(mirror(side, [0.75, 5.2, 4]), mirror(side, [2.1, 5.3, 2.8]), 0.26, hornColour, 1.2),
      spike(mirror(side, [0.35, 5.15, 5.95]), mirror(side, [0.4, 4.4, 6.1]), 0.11, '#ffffff', 1.4),
    ]),
    block([0.1, 0.12, 1.4], fire, mirror(side, [1.48, 2.8, -0.3]), [0, 0, 0], 2.6),
    ...joint(sided('foreleg', side), leg(side, 1.2)),
    ...joint(sided('hindleg', side), leg(side, -1.5)),
    ...joint(sided('wing', side), wing(side)),
  ]),
]

export const look: Creature = { build: dragon, gait: { style: 'flutter', height: 0.4 }, wings: { root: 1.6, floor: 2.9, strength: 0.6 }, scale: 1.05, burst: { colour: '#ff9a2e', glow: 1.9 }, rig }
