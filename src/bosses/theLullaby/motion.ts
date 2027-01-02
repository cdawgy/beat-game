import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const wings = (fold: number, lift = 0): Keys => eachSide('wings', (side) => ({ turn: [0, side * -fold, side * lift] }))
const arms = (lift: number, spread = 0): Keys => eachSide('arm', (side) => ({ turn: [lift, 0, side * spread] }))
const oneArm = (which: number, turn: Triple): Keys => ({ [sided('arm', which)]: { turn } })

const hush: Motion = {
  swing: 0.3,
  recover: 0.9,
  faces: 'start',
  impact: { height: 0, width: 0 },
  keys: ({ side }) => ({
    ready: together(wings(1.75, -0.1), arms(0.15, -0.1), { root: { turn: [0.24, 0, side * -0.06], shift: [0, -0.4, 0] }, head: { turn: [0.5, 0, side * -0.12] }, bundle: { glow: 0.2 } }),
    strike: together(wings(1.95, -0.2), arms(0.25, -0.1), { root: { turn: [0.28, 0, side * 0.2], shift: [side * 0.9, -0.5, 0] }, head: { turn: [0.55, 0, side * 0.28] }, bundle: { glow: 0.8, turn: [0, 0, side * 0.3] } }),
  }),
}

const petals: Motion = {
  swing: 0.12,
  impact: { colour: '#ffb0d8', glow: 1.4, height: 1.8, width: 0.8, lean: 0.8 },
  keys: ({ side }) => ({
    ready: together(wings(0.95, 0.15), { root: { stretch: [0.94, 1.05, 0.94], turn: [0.06, side * -0.25, 0] }, feelers: { turn: [0.4, 0, 0] } }),
    strike: together(wings(-0.35, 0.3), { root: { stretch: [1.12, 0.94, 1.12], turn: [-0.14, side * 0.25, 0], shift: [0, 0.4, 0] }, feelers: { turn: [-0.4, 0, 0] }, head: { turn: [-0.2, 0, 0] } }),
  }),
}

const threePetals: Motion = {
  swing: 0.12,
  impact: { colour: '#d8a8ff', glow: 1.4, height: 1.8, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(wings(0.1, 0.55), oneArm(side, [-2.3, 0, side * 0.9]), { root: { turn: [-0.15, side * -0.4, side * 0.1], shift: [0, 0.6, 0] }, head: { turn: [-0.15, 0, side * 0.2] } }),
    strike: together(wings(0.25, -0.45), oneArm(side, [0.15, 0, side * 0.9]), { root: { turn: [0.25, side * 0.4, side * -0.12] }, head: { turn: [0.25, 0, side * -0.2] } }),
  }),
}

const cradle: Motion = {
  swing: 0.14,
  recover: 0.6,
  impact: { colour: '#ffd0e4', glow: 1.5, height: 2.4, width: 0.8 },
  keys: ({ side, isTurned }) => ({
    ready: together(wings(-0.1, 0.5), arms(-2.3, isTurned ? 0.5 : -0.15), { bundle: { shift: [0, 2.9, -0.2], stretch: [1.5, 1.5, 1.5], glow: 1 }, root: { turn: [-0.22, side * 0.2, 0], shift: [0, 0.8, 0] }, head: { turn: [-0.35, 0, 0] } }),
    strike: together(wings(1.1, -0.15), arms(-0.2, isTurned ? 0.5 : 0), { bundle: { shift: [0, -0.2, -0.3], glow: 1.6 }, root: { turn: [0.28, side * -0.2, 0], stretch: [1.08, 0.9, 1.08] }, head: { turn: [0.4, 0, side * 0.15] } }),
  }),
}

export const rig: Rig = {
  joints: {
    wingsLeft: { at: [-0.7, 3.5, -0.5] },
    wingsRight: { at: [0.7, 3.5, -0.5] },
    armLeft: { at: [-0.75, 3.55, 0.2] },
    armRight: { at: [0.75, 3.55, 0.2] },
    bundle: { at: [0, 2.75, 1.4] },
    head: { at: [0, 4.4, 0] },
    feelers: { at: [0, 5.5, 0.1], on: 'head' },
  },
  motions: { petals, threePetals, cradle, hush },
  impact: { colour: '#ffb8e0', glow: 1.4, height: 2, width: 0.8 },
  sway: (beat, isTurned) => together(wings(wave(beat, 4) * 0.12, wave(beat, 4, 1) * 0.07), {
    bundle: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0 : 0.18)] },
    head: { turn: [0, 0, wave(beat, 8) * 0.08] },
    feelers: { turn: [wave(beat, 2) * 0.1, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(wings(0.5 + wave(beat, 0.5) * 0.15, 0.3), arms(-0.5, 0.2), { bundle: { shift: [wave(beat, 0.5) * 0.3, -0.3 - beat * 0.1, 0.4], stretch: [2, 2, 2], glow: 1.4 }, root: { turn: [0.2, 0, wave(beat, 0.5) * 0.1] }, head: { turn: [0.45, 0, 0] } }),
    snap: together(wings(-0.4, 0.55), arms(-0.9, 1.3), { root: { turn: [-0.28, 0, 0], shift: [0, 1.2, 0] }, head: { turn: [-0.5, 0, 0] }, feelers: { turn: [-0.5, 0, 0] } }),
  },
  turned: { ...arms(-0.25, 0.85), head: { turn: [0.15, 0, 0] } },
  sheds: { bundle: { throw: [0.8, 2, 3.5], spin: [2.5, 0.5, 1.5], rests: 0.35 } },
}
