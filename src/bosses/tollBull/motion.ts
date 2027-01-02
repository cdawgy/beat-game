import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const legs = (front: number, back: number): Keys => together(eachSide('legFront', () => ({ turn: [front, 0, 0] })), eachSide('legBack', () => ({ turn: [back, 0, 0] })))
const head = (tip: number, drop = 0, twist = 0): Keys => ({ head: { turn: [tip, twist, 0], shift: [0, -drop, 0] } })

const pay: Motion = {
  swing: 0.1,
  impact: { colour: '#ffd060', glow: 1.4, height: 2.2, width: 1.1, lean: 0.8 },
  keys: ({ shapes: [blow], side }) =>
    blow.effect === 'dash'
      ? {
          ready: together(head(0.9, 0.4), legs(-0.25, -0.5), { root: { turn: [0.1, side * 0.15, 0], shift: [0, -0.3, -1.4] }, tail: { turn: [1, 0, 0] } }),
          strike: together(head(1, 0.2), legs(-0.9, 0.9), { root: { turn: [0.12, 0, 0], stretch: [0.88, 0.9, 1.3], shift: [0, 0.4, 0.8] }, tail: { turn: [1.4, 0, 0] } }),
        }
      : {
          ready: together(head(-0.4), legs(-1.3, 0.35), { root: { turn: [-0.5, 0, side * 0.1], shift: [0, 1.6, -0.4] }, gate: { shift: [0, 0.4, 0] } }),
          strike: together(head(0.35), legs(0.1, -0.15), { root: { turn: [0.18, 0, 0], shift: [0, -0.5, 0.4], stretch: [1.18, 0.82, 1.1] }, gate: { glow: 0.8 } }),
        },
}

const change: Motion = {
  swing: 0.12,
  faces: 'nothing',
  impact: { colour: '#ffd060', glow: 1.8, height: 3.6, width: 0.6 },
  keys: ({ side }) => ({
    ready: together(head(-0.35), legs(0.1, -0.1), { gate: { shift: [0, 2.1, 0.4], glow: 0.4 }, root: { turn: [-0.18, side * -0.25, 0], shift: [0, 0.6, 0], stretch: [0.94, 1.08, 0.94] }, tail: { turn: [1.2, side * -0.5, 0] } }),
    strike: together(head(0.35, 0.2), legs(-0.15, 0.15), { gate: { shift: [0, -0.5, 0.2], glow: 1.8, stretch: [1.2, 1, 1.4] }, root: { turn: [0.1, side * 0.25, 0], stretch: [1.15, 0.88, 1.08] }, tail: { turn: [0.6, side * 0.6, 0] } }),
  }),
}

const hornsInTheWall: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#c8b8a0', glow: 1.2, height: 2.6, width: 1.3 },
  keys: ({ note, isLast, shapes: [blow], side }) => {
    if (blow.effect === 'dash')
      return {
        ready: together(head(1.3, 0.8), legs(0, -0.3), { legFrontRight: { turn: [-1.2, 0, 0] }, root: { turn: [0.16, 0, 0], shift: [0, -0.2, -1.6] }, tail: { turn: [1.3, 0, 0] }, gate: { glow: 0.6 } }),
        strike: together(head(0.95, 0.5), legs(-0.4, 1.2), { root: { turn: [0.34, 0, 0], shift: [0, 0.5, 1], stretch: [0.92, 0.92, 1.22] }, tail: { turn: [1.8, 0, 0] } }),
      }
    if (isLast && note > 0)
      return {
        ready: together(head(1.5, 1), legs(-0.3, -0.4), { root: { turn: [0.28, 0, 0], shift: [0, -0.5, 0.2], stretch: [1.08, 0.9, 1.04] }, gate: { glow: 0.8 } }),
        strike: together(head(-0.75), legs(-1, 0.25), { root: { turn: [-0.45, 0, 0], shift: [0, 1.6, -1], stretch: [1.1, 1.1, 1] }, tail: { turn: [-0.3, 0, 0] } }),
      }
    return {
      ready: together(head(1.15, 0.7, side * 0.1), legs(-0.2, -0.25), { root: { turn: [0.25, side * 0.3, side * 0.12], shift: [side * 0.5, -0.3, 0.4] } }),
      strike: together(head(1.25, 0.8, side * -0.1), legs(0.15, 0.5), { root: { turn: [0.3, side * -0.3, side * -0.12], shift: [side * -0.5, 0, 0.8] }, tail: { turn: [1.4, side * 0.8, 0] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 5.4, 0.8] },
    hornLeft: { at: [-0.8, 8.5, 1.65], on: 'head' },
    hornRight: { at: [0.8, 8.5, 1.65], on: 'head' },
    gate: { at: [0, 3.85, 2.1] },
    legFrontLeft: { at: [-1.35, 3.4, 1.2] },
    legFrontRight: { at: [1.35, 3.4, 1.2] },
    legBackLeft: { at: [-1.35, 3.4, -2.3] },
    legBackRight: { at: [1.35, 3.4, -2.3] },
    tail: { at: [0, 4.8, -3.6] },
  },
  motions: { pay, change, hornsInTheWall },
  impact: { colour: '#ffd060', glow: 1.4, height: 2.4, width: 1 },
  stride: (beat) => ({
    legFrontLeft: { turn: [wave(beat, 2) * 0.4, 0, 0] },
    legBackRight: { turn: [wave(beat, 2) * 0.4, 0, 0] },
    legFrontRight: { turn: [-wave(beat, 2) * 0.4, 0, 0] },
    legBackLeft: { turn: [-wave(beat, 2) * 0.4, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    head: { turn: [wave(beat, 4) * 0.07, 0, isTurned ? 0.2 + wave(beat, 2) * 0.06 : 0] },
    tail: { turn: [0, 0, wave(beat, 2) * 0.35] },
  }),
  turning: {
    stagger: (beat) => together(head(0.5, 0.3, wave(beat, 0.5) * 0.4), legs(-0.2, 0.2), { root: { turn: [0.05, wave(beat, 1) * 0.2, wave(beat, 0.5) * 0.12] }, gate: { glow: 1 } }),
    snap: together(head(-0.7), legs(-1, 0.3), { root: { turn: [-0.45, 0, 0], shift: [0, 1.5, -0.5], stretch: [1.15, 1.1, 1.15] }, gate: { glow: 1.5 } }),
  },
  turned: { gate: { glow: 0.6 }, root: { turn: [0, 0, 0.05] } },
  sheds: { hornLeft: { throw: [-6, 9, 4], spin: [2, 1, 4] } },
}
