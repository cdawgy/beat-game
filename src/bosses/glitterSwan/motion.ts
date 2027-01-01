import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wings = (lift: number, sweep = 0): Keys => eachSide('wing', (side) => ({ turn: [0, side * sweep, side * lift] }))
const neck = (bow: number, aside = 0, head = 0): Keys => ({ neckLow: { turn: [bow * 0.5, 0, aside * 0.4] }, neckMid: { turn: [bow * 0.3, 0, aside * 0.35] }, neckHigh: { turn: [bow * 0.2, 0, aside * 0.25] }, head: { turn: [head, 0, 0] } })

const mirrorBall: Motion = {
  swing: 0.1,
  faces: 'nothing',
  keys: ({ side }) => ({
    ready: together(wings(0.2, 0.5), neck(-0.3, side * 0.3), { root: { turn: [0, side * -0.5, 0], stretch: [0.95, 1.05, 0.95] }, mirrors: { stretch: [0.9, 1, 0.9], glow: 0.8 } }),
    strike: together(wings(0.85, -0.2), neck(-0.5, side * -0.3, -0.3), { root: { turn: [0, side * 0.5, 0], stretch: [1.08, 0.92, 1.08] }, mirrors: { stretch: [1.25, 1.2, 1.25], glow: 1.1 }, fan: { turn: [-0.5, 0, 0] } }),
  }),
}

const figure: Motion = {
  swing: 0.15,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#e8ecff', glow: 1.6, height: 2.8, width: 0.7, lean: 0.9 },
  keys: ({ note, isLast, attack: { roll, count } }) => {
    const way = roll < 0.5 ? 1 : -1
    const sweep = (Math.PI * 2) / Math.max(1, count - 1)
    const tangent = Math.PI + (way * Math.PI) / 2
    const along = (through: number) => (isLast ? tangent + way * (Math.PI * 2.5) : tangent + way * sweep * through)
    return {
      ready: together(wings(isLast ? 0.9 : 0.45, isLast ? -0.3 : 0.2), neck(isLast ? -0.5 : 0.1, way * -0.4, 0), { root: { turn: [0, along(note), way * (isLast ? 0 : -0.3)], shift: [0, 0.3, 0] }, mirrors: { glow: 0.6 } }),
      strike: together(wings(isLast ? 0.1 : 0.75, isLast ? -0.9 : 0), neck(isLast ? 1.5 : 0.5, way * (isLast ? 0 : -0.7), isLast ? -0.9 : 0.1), { root: { turn: [isLast ? 0.08 : 0, along(note + 1), way * (isLast ? 0 : -0.42)], stretch: isLast ? [0.92, 0.92, 1.2] : [1, 1, 1] }, mirrors: { glow: 1.5 }, fan: { turn: [-0.4, 0, 0] } }),
    }
  },
}

const spotlight: Motion = {
  swing: 0.1,
  keys: ({ side, isLast }) => ({
    ready: together(wings(0.3, 0.2), neck(-0.7, side * 0.25, 0.4), { root: { turn: [-0.12, 0, 0] } }),
    strike: together(wings(isLast ? 1 : 0.5, isLast ? -0.2 : 0.1), neck(1.25, side * -0.15, -0.5), { root: { turn: [0.12, 0, 0], shift: [0, 0, 0.5] }, head: { turn: [-0.5, 0, 0], glow: 0.8 } }),
  }),
}

const glide: Motion = {
  swing: 0.1,
  keys: ({ isLast, side }) => ({
    ready: isLast ? together(wings(0.6, 0.5), neck(-0.8, 0, 0.3), { root: { turn: [-0.15, 0, 0], shift: [0, 0.4, -1.5] } }) : together(wings(0.5, 0.1), neck(-0.2, side * 0.5), { root: { turn: [0, side * 0.3, side * 0.15] } }),
    strike: isLast ? together(wings(0.1, -1), neck(1.9, 0, -1.4), { root: { turn: [0.05, 0, 0], stretch: [0.9, 0.9, 1.3] } }) : together(wings(-0.15, 0), neck(0.3, side * -0.5), { root: { turn: [0, side * -0.3, side * -0.15] }, mirrors: { glow: 1.8, stretch: [1.3, 1, 1.3] } }),
  }),
}

export const rig: Rig = {
  joints: {
    neckLow: { at: [0, 2.6, 2] },
    neckMid: { at: [0.8, 6.4, 1.4], on: 'neckLow' },
    neckHigh: { at: [1.3, 10, 0.2], on: 'neckMid' },
    head: { at: [0, 12.4, 1.2], on: 'neckHigh' },
    wingLeft: { at: [-1.3, 3.5, 0.3] },
    wingRight: { at: [1.3, 3.5, 0.3] },
    mirrors: { at: [0, 2.2, -0.4] },
    fan: { at: [0, 1.9, -2.8] },
  },
  motions: { mirrorBall, figure, spotlight, glide },
  impact: { colour: '#ff8ad8', glow: 1.4, height: 2.4, width: 0.7 },
  sway: (beat, isTurned) => ({
    ...together(neck(wave(beat, 4) * 0.12, wave(beat, 4, 1) * 0.16)),
    fan: { turn: [wave(beat, 2) * 0.1, 0, 0] },
    mirrors: isTurned ? { turn: [0, beat * 0.7, 0], shift: [0, 1.2 + wave(beat, 4) * 0.4, 0] } : { glow: 0.2 + wave(beat, 1) * 0.2 },
  }),
  turning: {
    stagger: (beat) => together(wings(1.1 + wave(beat, 0.5) * 0.08, 0.3), neck(1.3, wave(beat, 0.5) * 0.15, 0.5), { mirrors: { stretch: [1.06 + wave(beat, 0.25) * 0.05, 1, 1.06], glow: 1.5 } }),
    snap: together(wings(0.3, -0.5), neck(-0.9, 0, -0.5), { root: { turn: [-0.15, 0, 0], shift: [0, 0.8, 0] }, mirrors: { stretch: [2.2, 1.6, 2.2], glow: 1.2 } }),
  },
  turned: { mirrors: { stretch: [1.9, 1.15, 1.9], glow: 0.6 } },
}
