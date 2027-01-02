import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const fur = '#ead8f4'
const furShade = '#b89cdc'
const wing = '#9c78d8'
const rose = '#ee8cb8'
const paleRose = '#fcc8dc'
const skin = '#f4dcd4'

const theLullaby = () => [
  part(cone(1.25, 3, 9), furShade, { at: [0, 1.9, 0] }),
  orb(1, fur, [0, 3.3, 0], [1, 1.1, 0.9]),
  part(arc(0.95, 0.32, Math.PI * 2, 10), fur, { at: [0, 4, 0], turn: [Math.PI / 2, 0, 0] }),
  ...joint('head', [orb(0.72, skin, [0, 4.75, 0.25]), orb(0.8, furShade, [0, 4.95, -0.15], [1.05, 1, 0.9])]),
  ...bothSides((side) => [
    ...joint('head', [
      part(arc(0.17, 0.045, Math.PI, 6), '#4a2a5a', { at: mirror(side, [0.28, 4.82, 0.95]), turn: [0, 0, Math.PI] }),
      block([0.2, 0.05, 0.05], '#ffb0e0', mirror(side, [0.28, 4.66, 0.97]), [0, 0, 0], 3),
      orb(0.13, rose, mirror(side, [0.45, 4.52, 0.82]), [1, 0.7, 0.5]),
    ]),
    ...joint('feelers', [
      limb(mirror(side, [0.35, 5.5, 0.1]), mirror(side, [1.3, 6.6, 0.2]), 0.08, 0.05, furShade),
      ...ringOf(4, (_, index) => spike(mirror(side, [0.55 + index * 0.22, 5.75 + index * 0.25, 0.12]), mirror(side, [0.9 + index * 0.24, 5.6 + index * 0.24, 0.2]), 0.07, paleRose)),
    ]),
    ...joint(sided('wings', side), [
      sheet([mirror(side, [0.6, 3.9, -0.4]), mirror(side, [2.4, 6.2, -0.8]), mirror(side, [4.2, 5.9, -0.9]), mirror(side, [4.5, 4.5, -0.9]), mirror(side, [3.6, 3.6, -0.8]), mirror(side, [0.7, 3.2, -0.5])], wing),
      sheet([mirror(side, [0.6, 3, -0.5]), mirror(side, [3.2, 3.2, -0.9]), mirror(side, [3.6, 1.9, -1]), mirror(side, [2.6, 0.9, -0.9]), mirror(side, [1.5, 1.2, -0.8]), mirror(side, [0.5, 2.2, -0.5])], rose),
      orb(0.55, paleRose, mirror(side, [3.1, 5.1, -0.82]), [1, 1, 0.25]),
      orb(0.24, '#5a3a8a', mirror(side, [3.1, 5.1, -0.66]), [1, 1, 0.3]),
      orb(0.38, paleRose, mirror(side, [2.4, 2.1, -0.82]), [1, 1, 0.25]),
    ]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [0.75, 3.55, 0.2]), mirror(side, [1.5, 2.8, 0.9]), 0.22, 0.16, fur),
      limb(mirror(side, [1.5, 2.8, 0.9]), mirror(side, [0.35, 2.75, 1.35]), 0.16, 0.12, fur),
    ]),
  ]),
  ...joint('bundle', [orb(0.3, paleRose, [0, 2.75, 1.4], [1.2, 1.4, 1], 1.7)]),
]

export const look: Creature = { build: theLullaby, gait: { style: 'hover', height: 0.35, elevation: 0.3 }, wings: { root: 0.8, floor: 0.8, strength: 0.18 }, burst: { colour: '#ffc0e0', glow: 1.6 }, rig }
