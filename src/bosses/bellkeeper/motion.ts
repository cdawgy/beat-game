import { eachSide, together, wave, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const toll: Motion = {
  swing: 0.12,
  recover: 0.7,
  keys: ({ side }) => ({
    ready: together(eachSide('arm', (way) => ({ turn: [way === side ? -0.9 : 0.3, 0, way * 0.2] })), { bell: { turn: [0, 0, side * 0.6] }, clapper: { turn: [0, 0, side * 0.5] }, root: { turn: [0, 0, side * -0.12] }, hood: { turn: [0.1, side * -0.3, 0] } }),
    strike: together(eachSide('arm', (way) => ({ turn: [way === side ? 0.5 : -0.8, 0, way * 0.2] })), { bell: { turn: [0.1, 0, side * -0.75], glow: 0.9 }, clapper: { turn: [0, 0, side * -1.1], glow: 1 }, root: { turn: [0.05, 0, side * 0.16], shift: [0, -0.1, 0] }, hood: { turn: [0.25, side * 0.3, 0] } }),
  }),
}

const waveOfSound: Motion = {
  swing: 0.16,
  recover: 0.8,
  faces: 'start',
  impact: { colour: '#e08a44', glow: 1.3, height: 3.2, width: 0.9, lean: 0.9 },
  keys: ({ note, side }) => ({
    ready: together(eachSide('arm', (way) => ({ turn: [-2.3, 0, way * 0.35] })), { bell: { shift: [0, 1.6, 0], turn: [-0.75, 0, side * 0.1] }, clapper: { turn: [-0.7, 0, 0] }, root: { turn: [-0.18, 0, 0], shift: [0, 0.4, 0] }, hood: { turn: [-0.35, 0, 0] } }),
    strike: together(eachSide('arm', (way) => ({ turn: [-0.5, 0, way * (0.6 + note * 0.3)] })), { bell: { shift: [0, -0.5, 0.4], turn: [0.55, 0, 0], stretch: [1.22 + note * 0.12, 0.9, 1.22 + note * 0.12], glow: 1.4 }, clapper: { turn: [1.1, 0, 0], glow: 2 }, root: { turn: [0.28, 0, 0], stretch: [1.1, 0.86, 1.1] }, hood: { turn: [0.5, 0, 0] } }),
  }),
}

const lightning: Motion = {
  swing: 0.06,
  impact: { colour: '#a8e0ff', glow: 2, height: 9, width: 0.45, lean: 0.06 },
  keys: ({ side }) => ({
    ready: together(eachSide('arm', (way) => ({ turn: [-2.9, 0, way * -0.15] })), { bell: { turn: [-0.2, 0, 0], glow: 0.6 }, root: { turn: [-0.22, side * 0.2, 0], shift: [0, 0.3, 0] }, hood: { turn: [-0.5, 0, 0] } }),
    strike: together(eachSide('arm', (way) => ({ turn: [-1.2, way * (way === side ? 0 : 0.5), 0] })), { bell: { turn: [0.25, 0, 0] }, root: { turn: [0.22, side * -0.25, 0] }, hood: { turn: [0.3, 0, 0], glow: 1 } }),
  }),
}

export const rig: Rig = {
  joints: {
    hood: { at: [0, 6, 0.2] },
    bell: { at: [0, 11.2, -2.3] },
    clapper: { at: [0, 9.6, -2.3], on: 'bell' },
    armLeft: { at: [-2.5, 5.9, 0] },
    armRight: { at: [2.5, 5.9, 0] },
    chains: { at: [0, 5, 1] },
  },
  motions: { toll, wave: waveOfSound, lightning },
  impact: { colour: '#a8e0ff', glow: 1.5, height: 3, width: 0.8 },
  sway: (beat, isTurned) => ({
    bell: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.2 : 0.1)] },
    clapper: { turn: [0, 0, wave(beat, 4, 0.6) * 0.3] },
    hood: { turn: [0, wave(beat, 8) * 0.14, 0] },
  }),
  stride: (beat) => ({ armLeft: { turn: [wave(beat, 2) * 0.16, 0, 0] }, armRight: { turn: [-wave(beat, 2) * 0.16, 0, 0] } }),
  turning: {
    stagger: (beat) => together(eachSide('arm', (way) => ({ turn: [-2.6, 0, way * -0.5] })), { root: { turn: [0.3, 0, wave(beat, 1) * 0.12] }, bell: { turn: [wave(beat, 0.5) * 0.14, 0, wave(beat, 1) * 0.5], glow: 0.8 }, clapper: { turn: [0, 0, wave(beat, 1, 0.3) * 1.1] }, hood: { turn: [0.5, 0, 0] } }),
    snap: together(eachSide('arm', (way) => ({ turn: [-1.2, 0, way * 1.5] })), { root: { turn: [-0.35, 0, 0], shift: [0, 0.8, 0] }, bell: { shift: [0, 1.5, 0], stretch: [1.25, 1.1, 1.25], glow: 2 }, hood: { turn: [-0.7, 0, 0] } }),
  },
  turned: { bell: { turn: [0.12, 0, -0.3], shift: [-0.5, -0.7, 0], glow: 0.55 }, clapper: { glow: 1.2 }, root: { turn: [-0.06, 0, 0.05] } },
  sheds: { chains: { throw: [0, 4, 7], spin: [1.2, 0.5, 0] } },
}
