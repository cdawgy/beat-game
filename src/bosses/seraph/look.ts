import { Euler, Vector3 } from 'three'
import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const gold = '#ffbc18'
const bronze = '#8a4a14'
const paleGold = '#fff0a8'
const royal = '#2a3cc0'
const indigo = '#241a70'
const violet = '#6a30b0'
const white = '#ffffff'
const pupil = '#10206a'
const centreHeight = 5.6

const onRing = (turn: Triple, radius: number, angle: number, forward = 0): Triple => {
  const [x, y, z] = new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, forward).applyEuler(new Euler(...turn, 'ZYX')).toArray()
  return [x, y + centreHeight, z]
}

const eye = (turn: Triple, radius: number, angle: number, size: number) => [
  orb(size, white, onRing(turn, radius, angle), [1, 1, 1], 1.7),
  orb(size * 0.55, pupil, onRing(turn, radius, angle, size * 0.75)),
  orb(size * 0.55, pupil, onRing(turn, radius, angle, -size * 0.75)),
]

const ring = (turn: Triple, radius: number, thickness: number, eyeCount: number, eyeSize: number) => [
  part(arc(radius, thickness, Math.PI * 2, 20), gold, { at: [0, centreHeight, 0], turn, glow: 1.15 }),
  part(arc(radius - thickness * 1.25, thickness * 0.4, Math.PI * 2, 20), bronze, { at: [0, centreHeight, 0], turn }),
  ...ringOf(eyeCount, (angle) => eye(turn, radius, angle + Math.PI / 2, eyeSize)).flat(),
]

const featherWing = (side: number, root: Triple, reach: Triple, colour: string) => {
  const at = (along: number, up: number, back: number): Triple => mirror(side, [root[0] + reach[0] * along, root[1] + reach[1] * along + up, root[2] + reach[2] * along + back])
  return [
    sheet([at(0.25, -0.3, -0.1), at(0, 0.3, 0), at(0.5, 1.3, 0), at(1, 0.6, -0.2), at(0.78, 0, -0.2), at(0.92, -1, -0.4), at(0.6, -0.6, -0.3), at(0.62, -1.8, -0.4), at(0.34, -1, -0.3), at(0.25, -2.1, -0.3), at(0, -0.6, 0)], colour, 1.1),
    limb(at(0, 0.35, 0.05), at(0.5, 1.4, 0.05), 0.2, 0.15, gold, 1.2),
    limb(at(0.5, 1.4, 0.05), at(1, 0.65, -0.15), 0.15, 0.03, gold, 1.2),
    ...[0.5, 1].map((along) => orb(0.22, paleGold, at(along, along === 1 ? 0.65 : 1.45, 0.05), [1, 1, 1], 2)),
  ]
}

const wingEye = (side: number, [x, y, z]: Triple) => [
  orb(0.55, white, mirror(side, [x, y, z]), [1.25, 0.85, 0.6], 1.7),
  orb(0.26, pupil, mirror(side, [x, y, z + 0.34])),
]

const outer: Triple = [-1.3, 0, 0]
const middle: Triple = [-0.65, 0.75, 0]
const inner: Triple = [-0.3, -0.7, 0]

const seraph = () => [
  orb(0.95, paleGold, [0, centreHeight, 0], [1, 1, 1], 2.3),
  ...ringOf(8, (angle) => spike([Math.sin(angle) * 0.7, centreHeight + Math.cos(angle) * 0.7, 0], [Math.sin(angle) * 1.55, centreHeight + Math.cos(angle) * 1.55, 0], 0.22, gold, 1.5)),
  ...joint('inner', ring(inner, 2, 0.24, 2, 0.44)),
  ...joint('middle', ring(middle, 3.3, 0.3, 4, 0.58)),
  ...joint('outer', ring(outer, 4.8, 0.38, 0, 0)),
  ...ringOf(5, (angle, index) => joint(`eye${index}`, [
    orb(0.8, indigo, onRing(outer, 4.8, angle - Math.PI / 2)),
    orb(0.55, white, onRing(outer, 4.8, angle - Math.PI / 2, 0.5), [1, 1, 1], 1.7),
    orb(0.28, pupil, onRing(outer, 4.8, angle - Math.PI / 2, 0.95)),
    spike(onRing(outer, 5, angle - Math.PI / 2), onRing(outer, 6.4, angle - Math.PI / 2), 0.32, gold, 1.3),
  ])).flat(),
  ...bothSides((side) => joint(sided('wings', side), [
    ...featherWing(side, [2.3, centreHeight + 1.2, -1.4], [6, 2.8, -0.6], royal),
    ...featherWing(side, [2.8, centreHeight, -1.6], [6.8, 0.2, -0.4], indigo),
    ...featherWing(side, [2.1, centreHeight - 1.6, -1.2], [4.8, -1.8, -0.2], violet),
    ...wingEye(side, [4.6, centreHeight + 2.3, -1.5]),
    ...wingEye(side, [5.4, centreHeight + 0.1, -1.6]),
  ])),
  spike([0, centreHeight - 1.3, 0], [0, 0.6, 0], 0.55, gold, 1.3, 5),
]

export const look: Creature = { build: seraph, gait: { style: 'hover', height: 0.4, elevation: 0.4 }, wings: { root: 5.2, floor: 1, strength: 0.25 }, burst: { colour: '#fff0a0', glow: 2 }, rig }
