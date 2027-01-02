import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const legs = (key: (side: 1 | -1, end: 1 | -1) => [number, number, number]): Keys => Object.assign({}, eachSide('legFront', (side) => ({ turn: key(side, 1) })), eachSide('legBack', (side) => ({ turn: key(side, -1) })))
const splayed = (lift: number) => legs((side) => [0, 0, side * lift])

const boxes = ['boxBottom', 'boxMiddle', 'boxTop'] as const

const turnItUp: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { height: 3.5, width: 0.9 },
  keys: ({ note, isLast }) => {
    const facing = isLast ? boxes.length : Math.min(boxes.length, note + 1)
    const posed = (key: (index: number) => Keys[string]): Keys => Object.fromEntries(boxes.map((name, index) => [name, key(index)]))
    const away = (index: number) => (index % 2 ? -1.3 : 1.3)
    const newest = (index: number) => isLast || index === facing - 1
    return {
      ready: together(posed((index) => (index < facing ? { turn: [0, 0, 0], shift: [0, index * 0.25, -0.2], glow: newest(index) ? 0.9 : 0.25 } : { turn: [0, away(index), 0], shift: [0, index * 0.25, 0] })), splayed(-0.08), { root: { shift: [0, 0.2, 0] } }),
      strike: together(posed((index) => (index < facing ? { turn: [0, 0, 0], shift: [0, 0, newest(index) ? 1.1 : 0.4], stretch: newest(index) ? [1.2, 1.05, 1.35] : [1, 1, 1], glow: newest(index) ? 1.1 : 0.2 } : { turn: [0, away(index), 0] })), splayed(0.22), { root: { shift: [0, -0.5, 0] } }),
    }
  },
}

const bassBin: Motion = {
  swing: 0.1,
  recover: 0.5,
  faces: 'nothing',
  impact: { colour: '#ff5fc4', height: 1.8, width: 1.3, lean: 0.8 },
  keys: ({ side }) => ({
    ready: together(splayed(0.3), { root: { shift: [0, -0.9, 0] }, boxBottom: { stretch: [1.15, 1.08, 1.25], glow: 1 }, boxMiddle: { shift: [0, -0.15, 0] }, boxTop: { shift: [0, -0.3, 0], turn: [0, side * 0.25, 0] } }),
    strike: together(splayed(-0.18), { root: { shift: [0, 0.9, 0] }, boxBottom: { stretch: [1.3, 1, 1.45], glow: 1.5 }, boxMiddle: { stretch: [1.2, 1, 1.4], shift: [0, 0.35, 0], glow: 1 }, boxTop: { stretch: [1.15, 1, 1.35], shift: [0, 0.7, 0], turn: [0, side * -0.25, 0], glow: 0.8 }, horn: { stretch: [1.2, 1.2, 1.2] } }),
  }),
}

const hornLine: Motion = {
  swing: 0.08,
  recover: 0.5,
  impact: { colour: '#c8ff4a', height: 4, width: 0.5 },
  keys: ({ isTurned, side }) => ({
    ready: together(splayed(0.08), { root: { turn: [0.12, 0, 0], shift: [0, -0.2, 0] }, boxBottom: { turn: [0, side * -0.3, 0] }, boxMiddle: { turn: isTurned ? [0.15, side * 0.4, 0] : [0, side * 0.3, 0], glow: isTurned ? 1.2 : 0.2 }, boxTop: { shift: [0, 0.35, 0], glow: 0.6 }, horn: { turn: [-0.8, 0, 0], stretch: [1.2, 1.2, 1.2], glow: 0.5 } }),
    strike: together(splayed(-0.05), { root: { turn: [-0.28, 0, 0], shift: [0, 0, -0.7] }, boxBottom: { turn: [0, 0, 0] }, boxMiddle: { turn: [0, 0, 0], stretch: isTurned ? [1.1, 1, 1.35] : [1, 1, 1], glow: isTurned ? 1.6 : 0.3 }, boxTop: { shift: [0, 0, -0.35] }, horn: { turn: [0.1, 0, 0], stretch: [1.4, 1.4, 1.7], glow: 1 } }),
  }),
}

export const rig: Rig = {
  joints: {
    boxBottom: { at: [0, 3.1, 0] },
    boxMiddle: { at: [0, 5.2, 0] },
    boxTop: { at: [0, 7.65, 0] },
    horn: { at: [0, 9, 0.4], on: 'boxTop' },
    legFrontLeft: { at: [-1.4, 3, 0.8] },
    legFrontRight: { at: [1.4, 3, 0.8] },
    legBackLeft: { at: [-1.4, 3, -0.8] },
    legBackRight: { at: [1.4, 3, -0.8] },
  },
  motions: { turnItUp, bassBin, hornLine },
  impact: { colour: '#ff5fc4', glow: 1.4, height: 2.4, width: 0.8 },
  stride: (beat) => legs((side, end) => [wave(beat, 2) * 0.22 * side * end, 0, Math.max(0, wave(beat, 2) * side * end) * side * 0.2]),
  sway: (beat, isTurned) => ({
    boxBottom: { stretch: [1, 1, 1 + Math.abs(wave(beat, 2)) * 0.08] },
    boxMiddle: { turn: [0, wave(beat, 4) * 0.08, isTurned ? wave(beat, 2) * 0.08 : 0] },
    boxTop: { turn: [0, wave(beat, 4, 1) * 0.14, 0] },
  }),
  turning: {
    stagger: (beat) => together(splayed(0.2), { root: { shift: [0, -0.4, 0], turn: [0, 0, wave(beat, 1) * 0.12] }, boxMiddle: { turn: [0, wave(beat, 1) * 0.35, 0] }, boxTop: { shift: [wave(beat, 0.5) * 0.35, 0.3, 0], turn: [0, 0, wave(beat, 0.5) * 0.3], glow: 1.5 } }),
    snap: together(splayed(-0.25), { root: { shift: [0, 0.6, 0], stretch: [1.1, 0.9, 1.1] }, boxMiddle: { shift: [0, 0.4, 0], glow: 1.5 }, boxBottom: { stretch: [1.2, 1, 1.2], glow: 1 } }),
  },
  turned: { boxMiddle: { turn: [0.08, 0, -0.08] }, boxTop: { glow: 0.5 } },
  sheds: { boxTop: { throw: [4.5, 6, 0], spin: [0, 0, 0], rests: 0.7 }, horn: { throw: [4.5, 6, 0], spin: [0, 0, 0], rests: 2.05 } },
}
