import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const mace = (lift: number, out = 0, tip = 0): Keys => ({ armLeft: { shift: [0, lift, 0], turn: [tip, 0, -out] } })
const tails = (flare: number, wide = 1): Keys => ({ tails: { turn: [flare, 0, 0], stretch: [wide, 1, 1] } })

const secondLine: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  hop: 0.4,
  impact: { colour: '#7fe3c0', glow: 1.3, height: 2, width: 0.5, lean: 0.4 },
  keys: ({ side, isTurned }) => ({
    ready: together(mace(1.9, 0.35, -0.3), tails(0.15), {
      armRight: { turn: [0, 0, isTurned ? 0.3 : 0.5] },
      parasol: { turn: [0, 0, 0.55], stretch: [1.35, 1.15, 1.35] },
      hat: { turn: [-0.2, 0, side * 0.2], shift: [0, 0.5, 0] },
      root: { turn: [-0.12, side * 0.45, side * -0.14], shift: [0, 0.5, 0] },
    }),
    strike: together(mace(-0.9, 0.2, 0.75), tails(1.05, 1.7), {
      armRight: { turn: [0, 0, 0.2] },
      parasol: { turn: [0, side * 0.9, 0.85], stretch: [1.6, 0.8, 1.6], glow: 0.5 },
      hat: { turn: [0.25, 0, side * -0.15] },
      root: { turn: [0.22, side * -0.45, side * 0.14], stretch: [1.08, 0.9, 1.08] },
    }),
  }),
}

const parasol: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { colour: '#f08ac8', glow: 1.4, height: 2.4, width: 0.6 },
  keys: ({ note, isLast }) => ({
    ready: together(mace(0.4, 0.5), tails(-0.1), {
      armRight: { turn: [0, -1.2, 0.2] },
      parasol: { turn: [1.15, note * 1.57 - 1.57, 0], stretch: [0.45, 1.2, 0.45] },
      root: { turn: [-0.18, -0.35, 0] },
    }),
    strike: together(mace(-0.2, 0.7), tails(0.7, 1.4), {
      armRight: { turn: [isLast ? 0.4 : 0, -1.2, isLast ? -0.35 : 0.2] },
      parasol: { turn: [isLast ? 0.15 : 1.35, note * 1.57, 0], shift: [0, isLast ? -1.3 : 0, 0], stretch: [1.6, 1, 1.6], glow: 0.8 },
      root: { turn: [0.2, isLast ? 0 : 0.3, 0], stretch: isLast ? [1.18, 0.82, 1.18] : [1, 1, 1] },
      hat: { shift: [0, isLast ? 0.9 : 0.2, 0] },
    }),
  }),
}

export const rig: Rig = {
  joints: {
    armLeft: { at: [-1.45, 4.7, 0] },
    armRight: { at: [1.45, 4.7, 0] },
    parasol: { at: [2.65, 3.3, 1], on: 'armRight' },
    hat: { at: [0, 6, 0.1] },
    tails: { at: [0, 3.4, -0.6] },
  },
  motions: { secondLine, parasol },
  impact: { colour: '#ffc45c', glow: 1.4, height: 2, width: 0.6 },
  stride: (beat, isTurned) => ({
    armLeft: { shift: [0, Math.abs(wave(beat, 2)) * 0.5, 0] },
    tails: { turn: [0.15 + Math.abs(wave(beat, 2)) * 0.3, wave(beat, 2) * 0.2, 0] },
    armRight: { turn: [0, 0, isTurned ? wave(beat, 2) * 0.3 : 0] },
  }),
  sway: (beat, isTurned) => ({
    parasol: { turn: [0, wave(beat, 8) * 0.25, 0] },
    hat: { turn: [0, 0, wave(beat, 2) * (isTurned ? 0.12 : 0.05)] },
    root: { turn: [0, 0, wave(beat, 4) * 0.04] },
  }),
  turning: {
    stagger: (beat) => together(mace(1, 0.9), tails(0.6), { armRight: { turn: [wave(beat, 0.5) * 0.3, 0, 0.7] }, parasol: { turn: [wave(beat, 0.5) * 0.35, wave(beat, 1) * 1.2, 0.5], glow: 0.9 }, hat: { shift: [0, 0.4, 0], turn: [0, 0, wave(beat, 0.5) * 0.25] }, root: { turn: [0.1, 0, wave(beat, 1) * 0.15] } }),
    snap: together(mace(1.6, 1.2), tails(1.1, 1.6), { armRight: { turn: [0, 0, 1.1] }, hat: { shift: [0, 1.4, 0] }, root: { turn: [-0.3, 0.5, 0], stretch: [1.15, 0.9, 1.15] } }),
  },
  turned: { hat: { turn: [0.15, 0, 0.22] }, armRight: { turn: [0, -0.5, 0.35] } },
  sheds: { parasol: { throw: [7, 9, -4], spin: [2, 1.5, 2.5], rests: 0.8 } },
}
