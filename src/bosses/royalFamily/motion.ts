import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { watchers } from './rules'

const arms = (lift: number, sweep = 0): Keys => eachSide('arm', (side) => ({ turn: [sweep, 0, side * lift] }))
const skirt = (width: number, height: number, glow = 0): Keys => ({ gown: { stretch: [width, height, width] }, hem: { stretch: [width, 1, width], glow } })
const spread = together(arms(0.25, -0.3), skirt(1.35, 0.8, 0.35), { root: { stretch: [1.05, 0.88, 1.05], turn: [0.12, 0, 0] }, crown: { shift: [0, 0.2, 0] } })

const cutsIn: Motion = {
  swing: 0.16,
  hop: 2,
  recover: 0.6,
  keys: ({ shapes: [mark] }) => (watchers.has(mark)
    ? {
        ready: { armLeft: { turn: [-0.2, 0, -1] }, armRight: { turn: [0, 0, 0.35] }, head: { turn: [-0.15, 0.4, 0] }, root: { turn: [-0.08, 0, 0.1], stretch: [0.92, 1.15, 0.92] }, crown: { glow: 0.3 } },
        strike: spread,
      }
    : {
        ready: { armRight: { turn: [-1.2, 0, 0.6], stretch: [1.35, 1.35, 1.35] }, armLeft: { turn: [0.4, 0, 0.9] }, head: { turn: [0.35, 0, 0] }, root: { turn: [0.42, -0.25, 0], shift: [0, -0.3, 0] }, cape: { turn: [0.5, 0, 0] } },
        strike: spread,
      }),
}

const leapfrog: Motion = {
  swing: 0.16,
  hop: 2.2,
  keys: ({ side }) => ({
    ready: together(arms(-0.5, 0.9), skirt(1.25, 0.68), { root: { stretch: [1.08, 0.8, 1.08], turn: [0.25, 0, 0] }, head: { turn: [-0.2, 0, 0] } }),
    strike: together(arms(1.2, -0.3), skirt(0.85, 1.15, 0.3), { root: { stretch: [0.92, 1.12, 0.92], turn: [0, side * 0.5, 0] }, cape: { turn: [0.7, 0, 0] } }),
  }),
}

const curtsey: Motion = {
  swing: 0.12,
  keys: ({ side }) => ({
    ready: together(arms(0.7, -0.4), { gown: { shift: [0, 0.6, 0], stretch: [0.9, 0.85, 0.9] }, hem: { shift: [0, 0.5, 0], stretch: [0.8, 1, 0.8] }, root: { turn: [-0.15, side * -0.8, 0], stretch: [0.95, 1.08, 0.95] }, head: { turn: [-0.2, 0, 0] } }),
    strike: together(arms(-0.4, 0.5), skirt(1.4, 0.72, 0.35), { root: { turn: [0.3, side * 0.8, 0], shift: [0, -0.5, 0] }, head: { turn: [0.4, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    gown: { at: [0, 3.2, 0] },
    hem: { at: [0, 1.5, 0], on: 'gown' },
    head: { at: [0, 4.4, 0] },
    crown: { at: [0, 5.25, 0], on: 'head' },
    armLeft: { at: [-0.62, 4, 0] },
    armRight: { at: [0.62, 4, 0] },
    cape: { at: [0, 4, -0.4] },
  },
  motions: { leapfrog, curtsey, cutsIn },
  impact: { colour: '#ffb040', glow: 1, height: 2.4, width: 0.7, lean: 0.6 },
  sway: (beat) => ({
    hem: { turn: [0, beat * 0.5, 0] },
    cape: { turn: [0.08 + wave(beat, 2) * 0.1, wave(beat, 4) * 0.15, 0] },
    head: { turn: [0, wave(beat, 4) * 0.15, wave(beat, 2) * 0.06] },
    armLeft: { turn: [0, 0, wave(beat, 4) * 0.12] },
    armRight: { turn: [0, 0, wave(beat, 4, 2) * 0.12] },
  }),
  turning: {
    stagger: (beat) => together(arms(-0.5, -0.6), { root: { turn: [0.2, wave(beat, 2) * 0.5, wave(beat, 0.5) * 0.1] }, head: { turn: [0.4, 0, 0] }, cape: { glow: 1.6, stretch: [1.2, 1.1, 1.4], turn: [0.5 + wave(beat, 0.5) * 0.2, 0, 0] } }),
    snap: together(arms(1.4), skirt(1.4, 0.95, 1.4), { root: { turn: [-0.15, 6.283, 0], shift: [0, 0.8, 0] }, crown: { shift: [0, 0.4, 0], glow: 1.5 } }),
  },
  turned: { armLeft: { turn: [0, 0, 0.7] }, armRight: { turn: [0, 0, 0.35] }, hem: { glow: 0.5 }, crown: { glow: 0.4 } },
  sheds: { cape: { throw: [0, 4, -6], spin: [-2.4, 0.4, 0.6], rests: 0.5 } },
}
