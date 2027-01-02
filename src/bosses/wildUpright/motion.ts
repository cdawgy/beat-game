import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { slideWay } from './rules'

const jaws = (open: number, forward = 0): Keys => ({
  keysUpper: { turn: [-open * 0.5, 0, 0], shift: [0, open * 0.7, forward] },
  keysLower: { turn: [open * 0.6, 0, 0], shift: [0, -open * 0.45, forward] },
})
const lid = (open: number, lift = 0): Keys => ({ lid: { turn: [-open, 0, 0], shift: [0, lift, 0] } })
const legs = (front: number, back: number, splay = 0): Keys => ({
  ...eachSide('legFront', (side) => ({ turn: [front, 0, side * splay] })),
  ...eachSide('legBack', (side) => ({ turn: [back, 0, side * splay] })),
})
const candles = (out: number, glow = 0): Keys => eachSide('candle', (side) => ({ turn: [0, 0, side * -out], glow }))

const leftHand: Motion = {
  swing: 0.12,
  impact: { colour: '#ff9a4a', height: 2.2, width: 0.9 },
  keys: ({ side }) => {
    const stamping = sided('legFront', side)
    return {
      ready: together(jaws(0.5), lid(0.2), legs(-0.3, 0.2), { [stamping]: { turn: [-1.1, 0, side * 0.7], shift: [0, 1.2, 0.6] }, root: { turn: [-0.3, side * -0.3, side * 0.12], shift: [0, 0.6, 0] } }),
      strike: together(jaws(-0.05), lid(0), legs(0, -0.1), { [stamping]: { turn: [0.2, 0, side * 0.5], shift: [side * 0.6, -0.2, 1], stretch: [1.4, 1.2, 1.4] }, root: { turn: [0.18, side * 0.35, side * -0.18], stretch: [1.06, 0.9, 1.06] } }),
    }
  },
}

const run: Motion = {
  swing: 0.08,
  impact: { colour: '#e8e0cc', height: 2, width: 0.6, lean: 0.9 },
  keys: ({ note, notes }) => {
    const along = note / Math.max(1, notes - 1) - 0.5
    return {
      ready: together(jaws(0.8), lid(0.9, 0.8), candles(0.5), { root: { turn: [-0.18, along * 0.9 - 0.2, 0] }, keysUpper: { glow: 0.5 } }),
      strike: together(jaws(0.15, 0.6), lid(0.5, 0.2), candles(0.2, 1), { keysUpper: { turn: [0, 0, along * -0.3], glow: 1 }, keysLower: { turn: [0, 0, along * 0.3], glow: 1 }, root: { turn: [0.2, along * 0.9 + 0.2, along * -0.2] } }),
    }
  },
}

const glissando: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#fff0c0', glow: 1.3, height: 2.4, width: 0.8, lean: 0.3 },
  keys: ({ attack: { roll }, side }) => {
    const way = slideWay(roll)
    return {
      ready: together(jaws(0.95), lid(0.6, 0.4), legs(-0.2, 0.2, 0.25), candles(0.4), { root: { turn: [-0.12, 0, way * -0.22], shift: [0, 0.4, 0] } }),
      strike: together(jaws(-0.12, 0.5), lid(-0.05), legs(0.3 * side, -0.3 * side, 0.1), candles(-0.2, 0.8), { root: { turn: [0.3, 0, way * 0.12], stretch: [1.05, 0.9, 1.08] } }),
    }
  },
}

const offTheRails: Motion = {
  swing: 0.1,
  recover: 0.5,
  keys: ({ shapes: [{ shape }] }) =>
    shape === 'circle'
      ? {
          ready: together(jaws(0.6), legs(-0.5, 0.5, 0.3), candles(0.6), { root: { turn: [-0.35, 0, 0], shift: [0, 2, 0] } }),
          strike: together(jaws(-0.1), legs(0, 0, -0.35), candles(-0.3, 1), { root: { turn: [0.1, 0, 0], stretch: [1.25, 0.72, 1.25] } }),
        }
      : {
          ready: together(jaws(0.3), legs(0.6, -0.6, 0.45), { root: { turn: [0.1, 0, 0], shift: [0, -0.8, -1], stretch: [1.08, 0.88, 0.95] } }),
          strike: together(jaws(1.25, 1.1), legs(-1, 1, 0.15), candles(-0.7), { root: { turn: [0.28, 0, 0], shift: [0, 0.5, 0.6], stretch: [0.92, 0.95, 1.4] } }),
        },
}

export const rig: Rig = {
  joints: {
    lid: { at: [0, 6.5, -1.1] },
    keysUpper: { at: [0, 3.8, 0.4] },
    keysLower: { at: [0, 2.2, 0.4] },
    legFrontLeft: { at: [-2, 2, 0.65] },
    legFrontRight: { at: [2, 2, 0.65] },
    legBackLeft: { at: [-2, 2, -0.65] },
    legBackRight: { at: [2, 2, -0.65] },
    candleLeft: { at: [-2.6, 4.3, 0.7] },
    candleRight: { at: [2.6, 4.3, 0.7] },
  },
  motions: { leftHand, run, glissando, offTheRails },
  impact: { colour: '#ff9a4a', glow: 1.3, height: 2.2, width: 0.7 },
  stride: (beat) => ({
    legFrontLeft: { turn: [wave(beat, 2) * 0.5, 0, 0] },
    legBackRight: { turn: [wave(beat, 2) * 0.5, 0, 0] },
    legFrontRight: { turn: [-wave(beat, 2) * 0.5, 0, 0] },
    legBackLeft: { turn: [-wave(beat, 2) * 0.5, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    keysUpper: { shift: [0, Math.max(0, wave(beat, 2)) * (isTurned ? 0.35 : 0.15), 0] },
    lid: { turn: [-Math.max(0, wave(beat, 4)) * 0.12, 0, 0] },
    ...eachSide('candle', (side) => ({ turn: [0, 0, side * wave(beat, 4) * 0.1] })),
    root: { turn: [0, 0, isTurned ? wave(beat, 2) * 0.07 : 0] },
  }),
  turning: {
    stagger: (beat) => together(jaws(0.6 + wave(beat, 0.5) * 0.4), lid(0.6 + wave(beat, 0.5) * 0.5, 0.5), legs(-0.2, 0.2, 0.3), { lid: { glow: 0.9 }, root: { turn: [-0.15, 0, wave(beat, 1) * 0.18] } }),
    snap: together(jaws(1.3), legs(-0.5, 0.5, 0.5), candles(0.9, 1.4), { root: { turn: [-0.35, 0, 0], shift: [0, 1.6, 0], stretch: [1.1, 1.1, 1.1] } }),
  },
  turned: { ...candles(0.35), ...jaws(0.15) },
  sheds: { lid: { throw: [4, 10, -7], spin: [-3, 1, 1.5] } },
}
