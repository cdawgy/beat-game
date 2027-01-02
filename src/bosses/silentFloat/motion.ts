import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { bearing } from '../../world/strikeShapes'

const wheels = (roll: number, lift = 0): Keys => ({ wheelFront: { turn: [roll, 0, 0], shift: [0, lift, 0] }, wheelMid: { turn: [roll, 0, 0], shift: [0, -lift, 0] }, wheelBack: { turn: [roll, 0, 0], shift: [0, lift, 0] } })
const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

const procession: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ff84d0', glow: 1.3, height: 2.4, width: 0.6 },
  keys: ({ side, shapes, attack: { aim, notes } }) => {
    const first = notes[0].shapes[0].centre
    const last = shapes[shapes.length - 1].centre
    const corner = Math.sign(turnBetween(aim, bearing(first, last))) || 1
    return {
      ready: together(wheels(-0.6, side * 0.15), { root: { turn: [-0.08, 0, side * -0.08], shift: [0, 0.3, -0.5] }, head: { turn: [-0.22, corner * 0.75, side * 0.12], shift: [0, 0.5, 0] }, crown: { stretch: [0.8, 1.5, 1], shift: [0, 0.2, 0] }, jaw: { shift: [0, -0.3, 0] } }),
      strike: together(wheels(0.6, side * -0.15), { root: { turn: [0.1, 0, side * 0.08], stretch: [1.04, 0.92, 1.02] }, head: { turn: [0.45, corner * 0.5, side * -0.12], shift: [0, -0.4, 0.5] }, crown: { turn: [0.35, 0, 0], stretch: [1.35, 1, 1] }, jaw: { shift: [0, 0.1, 0] }, plumesBack: { stretch: [1.15, 0.95, 1] } }),
    }
  },
}

const streamers: Motion = {
  swing: 0.1,
  impact: { colour: '#4affc4', glow: 1.5, height: 3, width: 0.5, lean: 0.9 },
  keys: ({ side }) => ({
    ready: together(wheels(-0.3), { head: { turn: [-0.55, side * -0.3, 0], shift: [0, 0.7, -0.8] }, jaw: { shift: [0, -0.5, 0] }, crown: { turn: [-0.3, 0, 0] }, plumesBack: { turn: [0.25, 0, 0], stretch: [0.6, 1.2, 1] }, root: { turn: [-0.1, 0, 0] } }),
    strike: together(wheels(0.5), { head: { turn: [0.4, side * 0.3, 0], shift: [0, -0.2, 1] }, jaw: { shift: [0, -0.9, 0.2] }, crown: { turn: [0.5, 0, 0], stretch: [1.5, 1.2, 1] }, plumesBack: { turn: [-0.35, side * 0.15, 0], stretch: [1.7, 1.3, 1] }, root: { turn: [0.08, 0, 0], shift: [0, 0, 0.6] }, nails: { shift: [0, 0, 0.5], glow: 1 } }),
  }),
}

const runaway: Motion = {
  swing: 0.12,
  recover: 0.6,
  keys: ({ shapes: [blow], side }) =>
    blow.effect === 'dash'
      ? {
          ready: together(wheels(-1), { root: { turn: [-0.16, 0, 0], shift: [0, 0.4, -1.4] }, head: { turn: [-0.4, 0, 0] }, plumesBack: { turn: [0.4, 0, 0] } }),
          strike: together(wheels(3, 0.2), { root: { turn: [0.2, 0, 0], shift: [0, 0.2, 1], stretch: [0.92, 0.94, 1.15] }, head: { turn: [0.35, 0, 0], shift: [0, 0, 0.8] }, crown: { turn: [-0.8, 0, 0] }, plumesBack: { turn: [-0.7, 0, 0], stretch: [1.3, 1.3, 1] } }),
        }
      : {
          ready: together(wheels(-0.8, side * 0.3), { root: { turn: [-0.05, side * -0.3, side * -0.18], shift: [0, 0.5, 0] }, head: { turn: [-0.2, side * -0.4, side * 0.2] } }),
          strike: together(wheels(0.8, side * -0.3), { root: { turn: [0.08, side * 0.3, side * 0.18], stretch: [1.08, 0.88, 1.02] }, head: { turn: [0.3, side * 0.4, side * -0.2] }, plumesBack: { turn: [0, side * 0.4, 0] } }),
        },
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 4.6, 0.9] },
    jaw: { at: [0, 3.9, 2.9], on: 'head' },
    nails: { at: [0, 3.72, 3.4], on: 'head' },
    crown: { at: [0, 7.2, 0.45], on: 'head' },
    plumesBack: { at: [0, 2.6, -4.6] },
    wheelFront: { at: [0, 1.05, 2] },
    wheelMid: { at: [0, 1.05, -0.9] },
    wheelBack: { at: [0, 1.05, -3.8] },
  },
  motions: { procession, streamers, runaway },
  impact: { colour: '#ffd84a', glow: 1.4, height: 2.4, width: 0.9 },
  stride: (beat) => wheels(wave(beat, 4) * 0.3),
  sway: (beat, isTurned) => ({
    head: { turn: [0, wave(beat, 8) * 0.12, wave(beat, 4) * (isTurned ? 0.18 : 0.04)] },
    crown: { turn: [0, 0, wave(beat, 2) * 0.08] },
    plumesBack: { turn: [0, 0, wave(beat, 4) * 0.08] },
    jaw: { shift: [0, isTurned ? Math.abs(wave(beat, 1)) * -0.25 : 0, 0] },
  }),
  turning: {
    stagger: (beat) => ({ root: { turn: [0, 0, wave(beat, 1) * 0.12] }, head: { turn: [0.1, wave(beat, 0.5) * 0.5, wave(beat, 0.5) * 0.15] }, jaw: { shift: [0, -0.5 + wave(beat, 0.25) * 0.4, 0] }, nails: { shift: [0, 0, 0.3], glow: 1.5 }, crown: { stretch: [1, 1.2, 1] } }),
    snap: together(wheels(1, 0.3), { root: { turn: [-0.18, 0, 0], shift: [0, 1.2, 0] }, head: { turn: [-0.45, 0, 0], shift: [0, 0.6, 0] }, jaw: { shift: [0, -1.4, 0.3] }, crown: { stretch: [1.5, 1.4, 1] }, plumesBack: { stretch: [1.6, 1.3, 1] } }),
  },
  turned: { jaw: { shift: [0, -1.05, 0.25], turn: [0.25, 0, 0.08], stretch: [1.06, 1, 1] } },
  sheds: { nails: { throw: [2, 8, 9], spin: [3, 1, 2] } },
}
