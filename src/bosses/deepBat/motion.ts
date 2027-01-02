import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wings = (forward: number, lift: number, span = 1): Keys => eachSide('wing', (side) => ({ turn: [0, side * -forward, side * lift], stretch: [span, 1, 1] }))
const ears = (pitch: number, out = 0, turn = 0): Keys => eachSide('ear', (side) => ({ turn: [pitch, turn, side * -out] }))

const wingClap: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.6, width: 0.8, lean: 0.6 },
  keys: ({ note, notes, isLast }) => {
    const meeting = notes > 1 ? note / (notes - 1) : 1
    return {
      ready: together(wings(-0.6, 0.4, 1.15), ears(-0.3, 0.3), { root: { shift: [0, 1.4, -0.6], turn: [-0.15, 0, 0] }, head: { turn: [-0.25, 0, 0] } }),
      strike: together(wings(isLast ? 1.45 : 0.15 + meeting, isLast ? 0.35 : 0, isLast ? 0.55 : 1), ears(0.5), { root: { shift: [0, isLast ? -0.6 : 0.5, isLast ? 0.4 : 0], turn: [isLast ? 0.25 : 0.1, 0, 0], stretch: isLast ? [1.1, 0.9, 1.1] : [1, 1, 1] }, head: { turn: [0.2, 0, 0], glow: isLast ? 1 : 0.3 } }),
    }
  },
}

const call: Motion = {
  swing: 0.08,
  impact: { colour: '#4ad8ff', height: 3.4, width: 0.5 },
  keys: ({ side }) => ({
    ready: together(ears(0.75, 0.1), wings(-0.25, 0.25), { root: { turn: [-0.2, 0, side * 0.08], shift: [0, 0.6, -0.5] }, head: { turn: [-0.55, 0, 0], shift: [0, 0.4, -0.7] }, voice: { stretch: [0.3, 1, 0.3] } }),
    strike: together(ears(-0.2, 0.35), wings(0.25, -0.2), { root: { turn: [0.2, 0, 0], shift: [0, 0, 0.4] }, head: { turn: [0.25, 0, 0], shift: [0, -0.2, 0.9], glow: 0.5 }, voice: { stretch: [3, 1, 3], glow: 0.4 } }),
  }),
}

const answer: Motion = {
  swing: 0.09,
  impact: { colour: '#8a5ad8', height: 2.4, width: 0.9 },
  keys: ({ side }) => ({
    ready: together(wings(-0.1, 0.65), { earLeft: { turn: [0.3, side > 0 ? -1.2 : 0.3, 0.2], stretch: side > 0 ? [1, 1, 1] : [1.2, 1.2, 1.2] }, earRight: { turn: [0.3, side > 0 ? -0.3 : 1.2, -0.2], stretch: side > 0 ? [1.2, 1.2, 1.2] : [1, 1, 1] }, head: { turn: [-0.15, side * 0.4, side * 0.2] }, root: { shift: [0, 1, 0] }, feet: { shift: [0, 0.7, 0], stretch: [1, 0.7, 1] } }),
    strike: together(wings(0.3, -0.45), ears(0.35, -0.1), { head: { turn: [0.35, 0, 0] }, root: { shift: [0, -1.4, 0], stretch: [1.08, 0.92, 1.08] }, feet: { shift: [0, -0.5, 0.3], stretch: [1.4, 1.9, 1.4] } }),
  }),
}

const swoop: Motion = {
  swing: 0.08,
  recover: 0.4,
  keys: ({ side }) => ({
    ready: together(wings(-0.5, 1.15, 0.6), ears(-1), { head: { turn: [0.55, 0, 0] }, root: { turn: [0.35, 0, side * 0.1], shift: [0, 0.6, -1], stretch: [0.95, 0.95, 0.95] }, feet: { turn: [-0.6, 0, 0] } }),
    strike: together(wings(-0.35, 0, 1.2), ears(-1.3), { head: { turn: [-0.2, 0, 0] }, root: { turn: [0.55, 0, 0], shift: [0, -1.2, 0.5], stretch: [1, 0.75, 1.35] }, feet: { turn: [1.1, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    wingLeft: { at: [-0.9, 3.4, 0] },
    wingRight: { at: [0.9, 3.4, 0] },
    head: { at: [0, 3.6, 0.9] },
    voice: { at: [0, 3.5, 2.4], on: 'head' },
    earLeft: { at: [-0.9, 5.2, 1.8], on: 'head' },
    earRight: { at: [0.9, 5.2, 1.8], on: 'head' },
    feet: { at: [0, 1.9, -0.3] },
  },
  motions: { wingClap, call, answer, swoop },
  impact: { colour: '#4ad8ff', glow: 1.4, height: 2.2, width: 0.7 },
  sway: (beat, isTurned) => ({
    wingLeft: { turn: [0, 0, -wave(beat, isTurned ? 1 : 2) * 0.1] },
    wingRight: { turn: [0, 0, wave(beat, isTurned ? 1 : 2) * 0.1] },
    head: { turn: [0, wave(beat, 4) * 0.15, 0] },
    feet: { turn: [wave(beat, 2, 0.5) * 0.15, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(wings(0.2, -0.55), { earLeft: { turn: [wave(beat, 0.5) * 0.6, 0, 0.4] }, earRight: { turn: [wave(beat, 0.5, 0.25) * 0.6, 0, -0.4] }, head: { turn: [0.4, wave(beat, 0.5) * 0.4, 0] }, root: { shift: [0, -0.4, 0], turn: [0, 0, wave(beat, 1) * 0.22] } }),
    snap: together(wings(-0.2, 0.8, 1.2), ears(-1.4, 0.3), { head: { turn: [-0.6, 0, 0], glow: 1.5 }, voice: { stretch: [2.5, 1, 2.5] }, root: { shift: [0, 0.8, 0], stretch: [1.15, 1.15, 1.15] } }),
  },
  turned: { earLeft: { turn: [-1.35, 0, 0.25] }, earRight: { turn: [-1.35, 0, -0.25] }, head: { turn: [0.1, 0, 0], glow: 0.35 }, root: { shift: [0, -1, 0] } },
}
