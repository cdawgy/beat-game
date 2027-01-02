import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wings = (lift: number, out = 0): Keys => eachSide('wing', (side) => ({ turn: [0, side * out, side * lift] }))
const tail = (lift: number, fan = 1, back = 0): Keys => ({ tail: { turn: [lift, 0, 0], stretch: [fan, fan, 1], shift: [0, 0, back] } })

const recoil: Motion = {
  swing: 0.08,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ff8c2a', height: 4, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(tail(0.4, 1.3), wings(0.15), { bigBarrel: { stretch: [1.2, 1.2, 1.2], glow: 1 }, root: { turn: [-0.15, Math.PI, 0] }, neck: { turn: [-0.15, side * 0.7, 0] }, head: { turn: [0, side * 1.4, 0], glow: 0.5 } }),
    strike: together(tail(-0.1, 1.15, 1.2), wings(1, -0.3), { bigBarrel: { shift: [0, 0, 0.9], glow: 2 }, root: { turn: [0.45, Math.PI, side * 0.08], shift: [0, 0.5, 0], stretch: [1.05, 0.92, 1.05] }, neck: { turn: [0.4, side * 0.5, 0] }, head: { turn: [0.2, side * 0.9, 0] } }),
  }),
}

const broadside: Motion = {
  swing: 0.1,
  hop: 0.8,
  impact: { colour: '#ffd040', height: 2.4, width: 0.7 },
  keys: ({ side }) => ({
    ready: together(tail(0.85, 1.35), wings(0.25, 0.4), { root: { turn: [-0.28, side * 0.15, 0], stretch: [1.1, 1, 1.05] }, neck: { turn: [-0.35, 0, 0] }, head: { turn: [0.3, 0, 0] }, bigBarrel: { glow: 1 } }),
    strike: together(tail(1.25, 1.35, -0.7), wings(0.6), { root: { turn: [0.18, side * -0.15, 0], shift: [0, 0, -0.6] }, neck: { turn: [0.25, 0, 0] }, head: { turn: [-0.1, 0, 0] }, bigBarrel: { stretch: [1.25, 1.25, 0.8], glow: 2 } }),
  }),
}

const strut: Motion = {
  swing: 0.14,
  hop: 2.4,
  impact: { height: 2, width: 1.2, lean: 0.8 },
  keys: ({ side }) => ({
    ready: together(wings(0.15), { [side > 0 ? 'legRight' : 'legLeft']: { turn: [-1.2, 0, 0], shift: [0, 0.9, 0.5] }, neck: { turn: [-0.65, 0, 0] }, head: { turn: [0.5, 0, side * 0.3] }, root: { turn: [-0.1, 0, side * -0.14], shift: [0, 0.3, 0] } }),
    strike: together(wings(0.35, 0.9), eachSide('leg', (way) => ({ turn: [0, 0, way * 0.3] })), tail(-0.2, 1.2), { neck: { turn: [0.4, 0, 0] }, head: { turn: [-0.2, 0, 0] }, root: { turn: [0.12, 0, 0], shift: [0, -0.4, 0], stretch: [1.15, 0.85, 1.15] } }),
  }),
}

const confetti: Motion = {
  swing: 0.1,
  faces: 'nothing',
  impact: { colour: '#e858c0', height: 3, width: 0.7 },
  keys: ({ side }) => ({
    ready: together(wings(0.7, 0.2), tail(0.7, 0.8), { neck: { turn: [-0.2, 0, 0], stretch: [1, 1.2, 1] }, head: { turn: [-1.1, 0, 0], stretch: [1.15, 1.15, 1.15], glow: 0.8 }, root: { stretch: [0.92, 1.08, 0.92] } }),
    strike: together(wings(-0.15, -0.3), { tail: { turn: [0.9, side * 0.3, side * 0.15], stretch: [1.7, 1.5, 1.15], glow: 1.8 }, neck: { turn: [0.15, 0, side * 0.12] }, head: { turn: [-0.5, side * 0.3, 0] }, root: { turn: [-0.1, 0, side * -0.12], stretch: [1.1, 0.9, 1.1] } }),
  }),
}

export const rig: Rig = {
  joints: {
    neck: { at: [0, 4.2, 1.1] },
    head: { at: [0, 8, 1.4], on: 'neck' },
    wingLeft: { at: [-1.45, 4.1, 0.5] },
    wingRight: { at: [1.45, 4.1, 0.5] },
    legLeft: { at: [-0.85, 2.6, 0] },
    legRight: { at: [0.85, 2.6, 0] },
    tail: { at: [0, 4.2, -1.6] },
    bigBarrel: { at: [0, 4.2, -1.6], on: 'tail' },
  },
  motions: { recoil, broadside, strut, confetti },
  impact: { colour: '#ff8c2a', glow: 1.4, height: 2.4, width: 0.8 },
  stride: (beat) => ({
    legLeft: { turn: [wave(beat, 2) * 0.55, 0, 0] },
    legRight: { turn: [-wave(beat, 2) * 0.55, 0, 0] },
    neck: { turn: [Math.abs(wave(beat, 2)) * 0.2, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    head: { turn: [0, wave(beat, 4) * 0.2, 0] },
    tail: { turn: [wave(beat, 2) * (isTurned ? 0.12 : 0.05), 0, 0] },
    wingLeft: { turn: [0, 0, -wave(beat, 2) * 0.06] },
    wingRight: { turn: [0, 0, wave(beat, 2) * 0.06] },
  }),
  turning: {
    stagger: (beat) => together(wings(-0.2), { tail: { turn: [wave(beat, 0.5) * 0.15, 0, wave(beat, 1) * 0.15] }, bigBarrel: { stretch: [1.35 + wave(beat, 0.25) * 0.1, 1.35, 1], glow: 2 }, neck: { turn: [0.45, 0, 0] }, head: { turn: [0.3, wave(beat, 1) * 0.5, 0] }, root: { shift: [0, -0.3, 0], turn: [0, 0, wave(beat, 0.5) * 0.1] } }),
    snap: together(wings(1.1, 0.3), tail(-0.3, 1.5), { neck: { turn: [-0.4, 0, 0] }, head: { turn: [-0.6, 0, 0], glow: 1.4 }, root: { turn: [0.4, 0, 0], shift: [0, 1, 0.5] } }),
  },
  turned: { tail: { stretch: [1.4, 1.25, 1], glow: 0.35 } },
  sheds: { bigBarrel: { throw: [3, 11, -7], spin: [4, 1, 3], rests: 0.5 } },
}
