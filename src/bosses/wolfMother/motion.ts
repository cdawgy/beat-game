import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const carried = (low: number, nose = 0, turn = 0): Keys => ({ neck: { turn: [low, turn, 0] }, head: { turn: [nose, turn * 0.6, 0] } })
const jaw = (open: number, glow = 0): Keys => ({ jaw: { turn: [open, 0, 0], glow } })
const legs = (front: number, rear: number, splay = 0): Keys => together(eachSide('legFront', (side) => ({ turn: [front, 0, side * splay] })), eachSide('legBack', (side) => ({ turn: [rear, 0, side * splay] })))
const bristling = (height: number, glow = 0): Keys => ({ hackles: { stretch: [1.15, height, 1], glow } })
const low = together(carried(1.15, -0.85), legs(-0.25, 0.3, 0.2), bristling(1.6, 0.4), { root: { shift: [0, -0.75, 0] }, tail: { turn: [-0.9, 0, 0] } })

const heels: Motion = {
  swing: 0.08,
  recover: 0.5,
  impact: { height: 2, width: 0.9, lean: 0.4 },
  keys: ({ side, isLast }) =>
    isLast
      ? {
          ready: together(low, jaw(0.8, 1.2), { root: { shift: [0, -0.3, -1], turn: [0.08, 0, 0] } }),
          strike: together(carried(0.75, -0.75), legs(-0.9, 0.7), bristling(1.7, 1), jaw(0.95, 1.5), { root: { turn: [0.06, 0, 0], shift: [0, 0.2, 2.4], stretch: [0.94, 0.94, 1.18] }, tail: { turn: [-1.1, 0, 0] } }),
        }
      : {
          ready: together(low, jaw(0.65, 0.8), { root: { turn: [0, side * 0.22, 0] }, head: { turn: [-0.1, -side * 0.2, 0] } }),
          strike: together(low, jaw(-0.15, 0.2), { neck: { turn: [-0.25, 0, 0] }, root: { turn: [0.05, -side * 0.25, side * 0.08], shift: [side * 0.9, 0, 0.35] } }),
        },
}

const circleThePrey: Motion = {
  swing: 0.12,
  recover: 0.4,
  keys: ({ shapes, side }) => {
    const leaping = shapes[0]?.effect === 'leap'
    return {
      ready: leaping
        ? together(carried(0.6, -0.55), legs(-0.5, 0.5, 0.15), bristling(1.4), jaw(0.2), { root: { shift: [0, -1.1, 0], turn: [0.05, 0, side * 0.08], stretch: [1.08, 0.9, 1] }, tail: { turn: [-0.6, side * 0.5, 0] } })
        : together(carried(-0.15, 0), eachSide('legFront', (way) => ({ turn: [way > 0 ? -1 : 0, 0, 0] })), bristling(1.5), jaw(0.5, 0.8), { root: { turn: [-0.24, 0, 0], shift: [0, 0.4, -0.3] } }),
      strike: leaping
        ? together(carried(0.4, -0.35), legs(-1.15, 1, 0.1), jaw(0.55, 1), { root: { shift: [0, 1.9, 0.4], turn: [-0.08, 0, -side * 0.1], stretch: [0.92, 0.95, 1.2] }, tail: { turn: [-1.3, -side * 0.4, 0] } })
        : together(carried(0.7, -0.5), legs(-0.15, 0.15, 0.2), jaw(0.1), { root: { turn: [0.14, 0, 0], shift: [0, -0.3, 0.3], stretch: [1.12, 0.86, 1.06] } }),
    }
  },
}

const bite: Motion = {
  swing: 0.08,
  recover: 0.45,
  impact: { height: 2.2, width: 0.8, lean: 0.8 },
  keys: ({ shapes, side }) => {
    const still = together(carried(1.1, -0.85), legs(-0.3, 0.35, 0.2), bristling(1.5), { root: { shift: [0, -0.9, -0.4] }, tail: { turn: [-1.1, 0, 0] } })
    if (!shapes.length) return { ready: together(still, jaw(0.1)), strike: together(still, jaw(0.18, 0.6), { head: { turn: [0, side * 0.12, 0] } }) }
    return {
      ready: together(still, jaw(0.85, 1.4), { root: { turn: [0.06, side * 0.14, 0], shift: [0, 0, -0.8] } }),
      strike: together(carried(0.7, -0.65), legs(-0.9, 0.8), jaw(-0.18, 0.5), { root: { turn: [0.08, -side * 0.1, 0], shift: [0, -0.2, 1.2], stretch: [0.92, 0.92, 1.22] }, tail: { turn: [-1.2, side * 0.3, 0] } }),
    }
  },
}

const sitting = together(eachSide('legBack', () => ({ turn: [-0.75, 0, 0], shift: [0, 0.5, 0.5] })), eachSide('legFront', () => ({ turn: [0.42, 0, 0] })), { root: { turn: [-0.4, 0, 0], shift: [0, -0.35, -0.3] } })

const howl: Motion = {
  swing: 0.2,
  recover: 0.8,
  faces: 'start',
  impact: { colour: '#a8c8ff', glow: 1.6, height: 4, width: 1.2 },
  keys: ({ side }) => ({
    ready: together(sitting, carried(0.35, 0.2), jaw(0.05), bristling(1.3), { tail: { turn: [-0.5, 0, 0] } }),
    strike: together(sitting, carried(-0.65, -0.85), jaw(0.85, 1.8), bristling(1.7, 0.9), { head: { turn: [0, side * 0.1, side * 0.08] }, tail: { turn: [-1.25, side * 0.3, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    neck: { at: [0, 5.1, 1.5] },
    head: { at: [0, 7.3, 2.35], on: 'neck' },
    jaw: { at: [0, 7.05, 2.9], on: 'head' },
    legFrontLeft: { at: [-1.15, 4.1, 1.35] },
    legFrontRight: { at: [1.15, 4.1, 1.35] },
    legBackLeft: { at: [-1.15, 3.85, -2.75] },
    legBackRight: { at: [1.15, 3.85, -2.75] },
    tail: { at: [0, 4.7, -3.8] },
    hackles: { at: [0, 5.6, -0.2] },
  },
  motions: { heels, circleThePrey, bite, howl },
  impact: { colour: '#a8c8ff', glow: 1.4, height: 2.4, width: 1 },
  stride: (beat, isTurned) => ({
    legFrontLeft: { turn: [isTurned ? 0 : wave(beat, 2) * 0.45, 0, 0] },
    legFrontRight: { turn: [-wave(beat, 2) * 0.45, 0, 0] },
    legBackLeft: { turn: [-wave(beat, 2, 0.3) * 0.4, 0, 0] },
    legBackRight: { turn: [wave(beat, 2, 0.3) * 0.4, 0, 0] },
    root: { turn: [isTurned ? Math.abs(wave(beat, 2)) * 0.12 : 0, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    tail: { turn: [0, wave(beat, 4) * 0.28, 0] },
    neck: { turn: [wave(beat, 2) * 0.05 + (isTurned ? 0.22 : 0), wave(beat, 8) * 0.14, 0] },
    jaw: { turn: [Math.max(0, wave(beat, 1)) * (isTurned ? 0.3 : 0.12), 0, 0] },
    ...(isTurned ? { legFrontLeft: { turn: [wave(beat, 2) * 0.1, 0, 0] } } : {}),
  }),
  turning: {
    stagger: (beat) => together(carried(0.6, -0.3, wave(beat, 1) * 0.5), bristling(1.6, 1), { legFrontLeft: { turn: [-0.8 + wave(beat, 0.25) * 0.2, 0, -0.2], shift: [0, 0.6, 0], glow: 1 }, root: { turn: [0.08, 0, 0.12 + wave(beat, 0.5) * 0.05], shift: [0, -0.4, 0] }, jaw: { turn: [0.4, 0, 0] } }),
    snap: together(sitting, carried(-0.7, -0.8), jaw(0.9, 2), bristling(1.8, 1.2), { tail: { turn: [-1.2, 0, 0] } }),
  },
  turned: { legFrontLeft: { turn: [-1.4, 0, -0.35], shift: [-0.25, 1.4, 0.4] }, root: { turn: [0, 0, 0.14] }, hackles: { stretch: [1, 1.35, 1] } },
}
