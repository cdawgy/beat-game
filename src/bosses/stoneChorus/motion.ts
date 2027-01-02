import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wrapped = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))
const arms = (lift: number, out: number): Keys => eachSide('arm', (side) => ({ turn: [lift, 0, side * out] }))

const triad: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.4, width: 0.5 },
  keys: ({ shapes: [{ heading }], attack: { aim } }) => {
    const toward = wrapped(Math.atan2(heading.x, heading.z) - aim)
    return {
      ready: together(arms(-0.4, 0.5), { root: { turn: [0.22, toward, 0], stretch: [1.08, 0.9, 1.08] }, mouth: { stretch: [1.35, 1.5, 1.2], glow: 0.6 } }),
      strike: together(arms(0.5, 1.4), { root: { turn: [-0.35, toward, 0], stretch: [0.92, 1.14, 0.92] }, mouth: { stretch: [2, 2.3, 1.7], shift: [0, 0, 0.25], glow: 2.2 }, cap: { shift: [0, 0.35, 0] } }),
    }
  },
}

const canon: Motion = {
  swing: 0.14,
  hop: 0.6,
  recover: 0.5,
  impact: { height: 0.8, width: 1, lean: 0.4 },
  keys: ({ side }) => ({
    ready: together(arms(-1, 0.4), { root: { turn: [-0.42, 0, side * 0.08], stretch: [1.08, 0.9, 1.08] }, mouth: { stretch: [0.8, 0.5, 1] } }),
    strike: together(arms(0.7, 0.9), { root: { turn: [0.6, 0, 0], shift: [0, 0, 0.7] }, mouth: { stretch: [1.5, 1.7, 1.3], glow: 1.4 }, foot: { turn: [-0.2, 0, 0] } }),
  }),
}

const steps: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { height: 0.6, width: 1.1, lean: 0.5 },
  keys: ({ side }) => ({
    ready: together(arms(-0.5, 2), { root: { shift: [0, 0.5, 0], stretch: [0.92, 1.12, 0.92], turn: [0, 0, side * 0.16] }, cap: { shift: [0, 0.3, 0] } }),
    strike: together(arms(-1, 0.1), { root: { stretch: [1.2, 0.76, 1.2], turn: [0.2, 0, side * -0.1] }, mouth: { glow: 1 }, foot: { stretch: [1.25, 1, 1.25] } }),
  }),
}

const hum: Motion = {
  swing: 0.18,
  recover: 0.7,
  keys: ({ side }) => ({
    ready: together(arms(-0.2, -0.25), { root: { shift: [0, -0.3, 0], stretch: [1.1, 0.86, 1.1] }, cap: { turn: [0, side * -0.6, 0] }, mouth: { stretch: [0.7, 1.3, 1], glow: 0.5 } }),
    strike: together(arms(0, 1.7), { root: { shift: [0, 0.6, 0], stretch: [0.94, 1.08, 0.94], turn: [0, side * 0.9, 0] }, cap: { shift: [0, 1.5, 0], turn: [0, side * 1.6, 0], glow: 1 }, mouth: { stretch: [1.5, 1.5, 1.4], glow: 1.8 }, foot: { turn: [0, side * -0.9, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    mouth: { at: [0, 2.3, 1] },
    cap: { at: [0, 3.6, 0] },
    armLeft: { at: [-1, 2.9, 0] },
    armRight: { at: [1, 2.9, 0] },
    foot: { at: [0, 0.4, 0] },
  },
  motions: { triad, canon, steps, hum },
  impact: { colour: '#d8c0ff', glow: 1.6, height: 2, width: 0.6 },
  sway: (beat) => ({
    cap: { shift: [0, Math.abs(wave(beat, 4)) * 0.08, 0] },
    mouth: { stretch: [1, 1 + wave(beat, 2) * 0.12, 1] },
  }),
  turning: {
    stagger: (beat) => together(arms(-1.6, 0.2), { root: { turn: [wave(beat, 0.5) * 0.08, 0, wave(beat, 1) * 0.18] }, cap: { shift: [wave(beat, 0.25) * 0.15, 0.25, 0], turn: [0, 0, wave(beat, 0.5) * 0.25], glow: 1.4 }, mouth: { stretch: [1.5, 1.8, 1.2], glow: 1 } }),
    snap: together(arms(0, 2.1), { root: { turn: [-0.3, 0, 0], stretch: [1.15, 0.86, 1.15] }, mouth: { stretch: [1.8, 2, 1.4], glow: 2 } }),
  },
  turned: { mouth: { stretch: [1.25, 1.35, 1.1], glow: 0.7 }, armLeft: { turn: [0, 0, -0.35] }, armRight: { turn: [0, 0, 0.35] } },
  sheds: { cap: { throw: [4, 7, -3], spin: [-1.4, 0.6, -2.2], rests: 0.5 } },
}
