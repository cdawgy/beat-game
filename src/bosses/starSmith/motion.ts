import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const hammer = (lift: number, inward: number, tip: number, glow = 0): Keys => ({ hammerArm: { turn: [lift, -inward, 0] }, hammer: { turn: [tip, 0, 0], glow } })
const tongs = (lift: number, inward: number): Keys => ({ tongsArm: { turn: [lift, inward, 0] } })

const raised = together(hammer(-1.7, 0.1, 0.9), { root: { turn: [-0.2, 0.15, 0], stretch: [0.96, 1.07, 0.96] }, head: { turn: [-0.3, 0, 0] } })
const rung = together(hammer(-0.8, 0.95, -0.35, 0.8), { root: { turn: [0.24, -0.1, 0], stretch: [1.08, 0.9, 1.08] }, head: { turn: [0.35, 0, 0] }, anvil: { glow: 0.5 } })

const hammerAndSparks: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { height: 3.4, width: 0.9 },
  keys: ({ side }) => ({
    ready: together(raised, tongs(-0.5, -0.5), { root: { turn: [-0.2, side * 0.2, 0] } }),
    strike: together(rung, tongs(-0.2, -0.8), { anvil: { stretch: [1.15, 1.1, 1.15], glow: 1 } }),
  }),
}

const hotIron: Motion = {
  swing: 0.1,
  keys: ({ side }) => ({
    ready: together(hammer(-1.9, 0.2, 0.9), tongs(-1.25, 0.2), { star: { stretch: [1.8, 1.8, 1.8], glow: 1.2 }, root: { turn: [-0.1, side * -0.3, 0] }, head: { turn: [0, side * 0.2, 0] } }),
    strike: together(hammer(-0.9, 1.1, 0.5, 0.8), tongs(-0.8, 0.6), { star: { stretch: [2.8, 1.2, 2.8], glow: 1.8 }, root: { turn: [0.26, side * 0.15, 0] }, head: { turn: [0.3, 0, 0] } }),
  }),
}

const constellation: Motion = {
  swing: 0.12,
  recover: 0.7,
  impact: { colour: '#80d8ff', height: 4, width: 0.5, lean: 0.1 },
  keys: ({ isLast, side, shapes: [{ centre }] }) => {
    const place: Triple = [centre.x, 1.1, centre.z]
    const laid = together(tongs(-1, 0.5), { star: { stretch: [1.9, 1.9, 1.9], glow: 1 } })
    return {
      ready: together(raised, laid, { root: { turn: [-0.18, side * 0.15, 0] } }),
      strike: together(isLast ? together(hammer(-1.1, 2, 0.9, 1.2), { root: { turn: [0.15, -0.9, 0] }, head: { turn: [0.15, 0.4, 0] } }) : rung, tongs(-1, 0.1), { star: { at: place, stretch: [3.2, 3.2, 3.2], glow: 1.4 } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    legs: { at: [0, 2.1, 0] },
    anvil: { at: [0, 3.5, 0] },
    head: { at: [0, 4.7, 0.25] },
    beard: { at: [0, 4.7, 0.8], on: 'head' },
    hammerArm: { at: [1.95, 3.8, 0] },
    hammer: { at: [2.6, 2.3, 1.6], on: 'hammerArm' },
    tongsArm: { at: [-1.95, 3.8, 0] },
    star: { at: [-0.5, 1.9, 2.35], on: 'tongsArm' },
  },
  motions: { hammerAndSparks, hotIron, constellation },
  impact: { colour: '#80d8ff', glow: 1.5, height: 2.4, width: 0.8, lean: 0.4 },
  stride: (beat) => ({
    legs: { turn: [wave(beat, 2) * 0.12, wave(beat, 2) * 0.16, 0] },
    hammerArm: { turn: [wave(beat, 2) * 0.18, 0, 0] },
    tongsArm: { turn: [-wave(beat, 2) * 0.18, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    head: { turn: [wave(beat, 2) * 0.05, wave(beat, 8) * 0.15, 0] },
    anvil: { glow: Math.max(0, wave(beat, 1)) * (isTurned ? 0.25 : 0.1) },
    star: { turn: [0, beat * 0.8, 0] },
  }),
  turning: {
    stagger: (beat) => together(hammer(-2, -0.2, 0.6, Math.max(0, wave(beat, 0.5)) * 1.5), tongs(-1.6, -0.3), { head: { turn: [-0.4, wave(beat, 0.5) * 0.4, 0] }, beard: { glow: 1.5, stretch: [1.2, 1.2, 1.2] }, root: { turn: [-0.1, 0, wave(beat, 1) * 0.1] } }),
    snap: together(hammer(-2.3, -0.4, 0.8, 2), tongs(-1.9, -0.6), { root: { turn: [-0.25, 0, 0], stretch: [1.1, 1.14, 1.1] }, head: { turn: [-0.5, 0, 0] }, anvil: { glow: 1.2 } }),
  },
  turned: { hammer: { glow: 1.5, stretch: [1.12, 1.12, 1.12] } },
  sheds: { beard: { throw: [1.5, 5, 6], spin: [3, 0.5, 1], rests: 0.6 } },
}
