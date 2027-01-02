import { Euler, Quaternion, Vector3 } from 'three'
import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const arms = 6
const height = 3.6
const indices = Array.from({ length: arms }, (_, index) => index)

const angleOf = (name: 'point' | 'thorn', index: number) => (index / arms) * Math.PI * 2 + (name === 'thorn' ? Math.PI / arms : 0)

const folded = (angle: number, forward: number): Triple => {
  const turn = new Quaternion().setFromAxisAngle(new Vector3(Math.cos(angle), -Math.sin(angle), 0), forward)
  const { x, y, z } = new Euler().setFromQuaternion(turn, 'YXZ')
  return [x, y, z]
}

const spikes = (name: 'point' | 'thorn', forward: number, length: number, roll = 0, glow = 0): Keys =>
  Object.fromEntries(indices.map((index) => {
    const [x, y, z] = folded(angleOf(name, index), forward)
    return [`${name}${index}`, { turn: [x, y, z - roll] as Triple, stretch: [length, length, Math.max(0.6, length)] as Triple, glow }]
  }))

const halo = (size: number, roll: number, glow: number): Keys => ({ halo: { stretch: [size, size, 1], turn: [0, 0, -roll], glow } })

const threeOpen = (forward: number, length: number): Keys =>
  Object.fromEntries(indices.map((index) => {
    const isOpen = index % 2 === 0
    return [`point${index}`, { turn: folded(angleOf('point', index), isOpen ? forward : 1.35), stretch: (isOpen ? [length, length, 1.4] : [0.55, 0.55, 1]) as Triple, glow: isOpen ? 0.1 : 0 }]
  }))

const prism: Motion = {
  swing: 0.09,
  recover: 0.6,
  impact: { height: 4, width: 0.5, lean: 0.9 },
  keys: ({ note, isFirst }) => {
    const bright = note * 0.15
    const spear = together(spikes('point', 1.3, 1.05), spikes('thorn', 1.2, 0.8))
    return {
      ready: together(isFirst ? spear : threeOpen(1.1, 1), halo(0.7, 0, bright), { core: { stretch: [0.85, 0.85, 1] }, root: { shift: [0, 0.4, -0.7], turn: [-0.15, 0, 0] } }),
      strike: together(isFirst ? together(spikes('point', 1.4, 1.55, 0, 0.15), spikes('thorn', 1.35, 1)) : together(threeOpen(0.15, 1.5), spikes('thorn', -0.4, 0.5)), halo(1.3, 0, bright + 0.15), { core: { stretch: [1.25, 1.25, 1.2], glow: 0.1 }, root: { shift: [0, 0, 0.9], turn: [0.2, 0, 0] } }),
    }
  },
}

const fourPoints: Motion = {
  swing: 0.09,
  keys: ({ note }) => {
    const roll = note * 0.55
    return {
      ready: together(spikes('point', 0.3, 0.45, roll - 0.5), spikes('thorn', 0.3, 0.4, roll - 0.5), halo(0.7, roll - 0.5, 0), { core: { stretch: [1.25, 1.25, 1.25], glow: 0.1 } }),
      strike: together(spikes('point', -0.1, 1.4, roll + 0.3, 0.1), spikes('thorn', -0.1, 0.9, roll + 0.3), halo(1.25, roll + 0.3, 0.1), { core: { stretch: [0.85, 0.85, 0.85] } }),
    }
  },
}

const burstOrDrop = (inward: number, outward: number): Motion['keys'] => ({ note, side, isTurned, shapes: [first] }) => {
  const roll = note * 0.35 * side
  if (first.shape === 'circle') {
    const aimedDown = (forward: number, stretch: Triple, glow: number): Keys =>
      Object.fromEntries((isTurned ? [2, 4] : [3]).map((index) => [`point${index}`, { turn: folded(angleOf('point', index), forward), stretch, glow }]))
    return {
      ready: together(spikes('point', 0.5, 0.5), spikes('thorn', 0.5, 0.5), aimedDown(0.25, [1.7, 1.9, 1], 0.2), halo(0.75, roll, 0), { root: { shift: [0, 1.5, 0] } }),
      strike: together(spikes('point', -0.35, 0.8), spikes('thorn', -0.35, 0.7), aimedDown(0.5, [2, 2.3, 1], 0.3), halo(1.4, roll, 0.2), { root: { shift: [0, -1.4, 0.4], stretch: [1.1, 0.88, 1.1] } }),
    }
  }
  return {
    ready: together(spikes('point', inward, 0.5, roll - 0.4), spikes('thorn', inward, 0.5, roll + 0.4), halo(0.7, -roll, 0), { core: { stretch: [1.3, 1.3, 1.3], glow: 0.15 } }),
    strike: together(spikes('point', 0, outward, roll, 0.1), spikes('thorn', 0, outward * 1.15, roll, 0.1), halo(1.3, -roll, 0.1), { core: { stretch: [0.9, 0.9, 0.9] } }),
  }
}

const shards: Motion = { swing: 0.1, impact: { height: 1.4, width: 0.9 }, keys: burstOrDrop(0.9, 1.35) }

const ninePoints: Motion = { swing: 0.1, recover: 0.6, keys: burstOrDrop(-1, 1.5) }

const shed = (sideways: number, ahead: number, spin: Triple) => ({ throw: [sideways, 7, ahead] as Triple, spin, rests: 0.5 })

export const rig: Rig = {
  joints: {
    core: { at: [0, height, 0] },
    halo: { at: [0, height, 0] },
    ...Object.fromEntries(indices.flatMap((index) => [[`point${index}`, { at: [0, height, 0] }], [`thorn${index}`, { at: [0, height, 0] }]])),
  },
  motions: { prism, fourPoints, shards, ninePoints },
  impact: { colour: '#c8f8ff', glow: 1.7, height: 3.6, width: 0.6 },
  sway: (beat, isTurned) => ({
    halo: { turn: [0, 0, beat * (isTurned ? -0.5 : 0.18)] },
    core: { stretch: [1, 1, 1 + wave(beat, 2) * 0.1] },
    root: { turn: [0, 0, isTurned ? wave(beat, 4) * 0.28 : 0] },
  }),
  turning: {
    stagger: (beat) => together(spikes('point', wave(beat, 0.5) * 0.25, 1, wave(beat, 1) * 0.2, 0.8), { core: { stretch: [1.2, 1.2, 1.2], glow: 1.5 }, root: { turn: [wave(beat, 1) * 0.15, 0, wave(beat, 0.5) * 0.12] } }),
    snap: together(spikes('thorn', 0, 1.7, 0, 1), { core: { stretch: [1.5, 1.5, 1.5], glow: 2 }, halo: { stretch: [1.5, 1.5, 1], glow: 1.5 } }),
  },
  turned: {
    core: { stretch: [1.15, 1.15, 1.15], glow: 0.5 },
    point0: { stretch: [1.2, 1.2, 1] },
    point2: { stretch: [1.2, 1.2, 1] },
    point4: { stretch: [1.2, 1.2, 1] },
    halo: { stretch: [0.75, 0.75, 1] },
  },
  sheds: { point1: shed(6, 2, [2, 0, -0.8]), point3: shed(1, 6, [-2, 0, 0.5]), point5: shed(-6, 2, [2, 0, 0.8]) },
}
