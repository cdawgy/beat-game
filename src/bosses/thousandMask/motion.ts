import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const faceTurn = 0.63

const tiers = (low: number, middle: number, high: number): Keys => ({ tierLow: { turn: [0, low, 0] }, tierMid: { turn: [0, middle, 0] }, tierHigh: { turn: [0, high, 0] } })

const laughing: Motion = {
  swing: 0.1,
  keys: ({ side, note }) => ({
    ready: together(tiers(note * 0.4, -note * 0.4, note * 0.4), eachSide('hand', (way) => ({ shift: [way * 0.6, 2.4, 0.5], turn: [-0.4, 0, way * -0.3] })), { head: { turn: [-0.55, 0, side * 0.2], shift: [0, 0.7, 0] }, root: { turn: [-0.1, 0, 0] } }),
    strike: together(tiers(note * 0.4 + 0.5, -note * 0.4 - 0.5, note * 0.4 + 0.5), eachSide('hand', (way) => ({ shift: [way * -1, -2.6, 2.6], turn: [0.9, 0, 0] })), { head: { turn: [0.4, 0, side * -0.25], shift: [0, -0.5, 0.6], stretch: [1.15, 0.9, 1.15] }, root: { turn: [0.18, 0, 0], stretch: [1.08, 0.9, 1.08] } }),
  }),
}

const bothFaces: Motion = {
  swing: 0.12,
  recover: 0.7,
  faces: 'start',
  impact: { colour: '#c79bff', glow: 1.5, height: 2.6, width: 0.8, lean: 0.5 },
  keys: ({ note, isTurned }) => {
    const way = isTurned ? -1 : 1
    const look = way * note * faceTurn
    return {
      ready: together(tiers(look - way * 0.9, -look, look - way * 0.5), eachSide('hand', (each) => ({ shift: [each * 0.9, 1, 0] })), { head: { turn: [-0.15, look - way * 0.3, 0], shift: [0, 1.5, 0], stretch: [1.2, 1.2, 1.2] }, skirt: { turn: [0, look * 0.5, 0] }, root: { shift: [0, 0.5, 0] } }),
      strike: together(tiers(look + way * 0.5, -look - way * 0.6, look + way * 0.2), eachSide('hand', (each) => ({ shift: [each * 2.2, 0, 0], turn: [0, 0, each * -0.9] })), { head: { turn: [0.1, look, 0], shift: [0, 1, 0], stretch: [1.65, 1.45, 1.65], glow: 0.9 }, skirt: { turn: [0, look * 0.5 + way * 0.7, 0], stretch: [1.3, 1, 1.3] }, root: { shift: [0, -0.2, 0] } }),
    }
  },
}

const weeping: Motion = {
  swing: 0.09,
  keys: ({ note }) => ({
    ready: together(tiers(1, 1.4, 2), eachSide('hand', (way) => ({ shift: [way * -2.4, 2.8, 1.2], turn: [0, 0, way * 0.4] })), { head: { turn: [-0.25, Math.PI, 0], shift: [0, 0.4, 0] }, root: { turn: [-0.05, 0, note * 0.04 - 0.08] } }),
    strike: together(tiers(1.4, 1, 2.3), eachSide('hand', (way) => ({ shift: [way * 0.8, 1, 2], turn: [0.7, 0, way * -0.5] })), { head: { turn: [-0.45, Math.PI, 0], shift: [0, -0.3, 0.8], glow: 0.8 }, root: { turn: [0.28, 0, 0.08 - note * 0.04] }, skirt: { turn: [-0.15, 0, 0] } }),
  }),
}

const blank: Motion = {
  swing: 0.12,
  faces: 'nothing',
  keys: ({ side, isLast, shapes }) => {
    const ready = together(tiers(side, side * -1, side), eachSide('hand', (way) => ({ shift: [way * -2, 0, 0] })), { head: { turn: [0, Math.PI / 2, 0], shift: [0, isLast ? 2.4 : 0.4, 0] }, root: { stretch: [0.85, 1.12, 0.85], shift: [0, isLast ? 1.6 : 0.3, 0] } })
    const strike = together(tiers(side * -1.4, side * 1.4, side * -1.4), eachSide('hand', (way) => ({ shift: [way * 1.8, isLast ? -3 : 0.4, 0] })), { head: { turn: [0, Math.PI / 2, 0], shift: [0, isLast ? -1.4 : 0, 0] }, skirt: { stretch: [1.6, 0.8, 1.6], turn: [0, side * 1.2, 0] }, root: { stretch: [1.2, isLast ? 0.7 : 0.9, 1.2] } })
    return { ready, strike: shapes.length ? strike : ready }
  },
}

export const rig: Rig = {
  joints: {
    tierLow: { at: [0, 4.3, 0] },
    tierMid: { at: [0, 6.55, 0] },
    tierHigh: { at: [0, 8.6, 0] },
    head: { at: [0, 10.4, 0] },
    laughingFace: { at: [0, 10.5, 0], on: 'head' },
    skirt: { at: [0, 2.6, 0] },
    handLeft: { at: [-3.7, 6, 0.8] },
    handRight: { at: [3.7, 6, 0.8] },
  },
  motions: { laughing, bothFaces, weeping, blank },
  impact: { colour: '#9affc8', glow: 1.3, height: 2.2, width: 0.8 },
  sway: (beat, isTurned) => ({
    ...tiers(beat * (isTurned ? 0.5 : 0.12), -beat * (isTurned ? 0.65 : 0.16), beat * (isTurned ? 0.8 : 0.2)),
    skirt: { turn: [0, wave(beat, 4) * 0.3, 0] },
    handLeft: { shift: [0, wave(beat, 4) * 0.4, 0] },
    handRight: { shift: [0, wave(beat, 4, 1) * 0.4, 0] },
  }),
  turning: {
    stagger: (beat) => together(tiers(wave(beat, 1) * 0.6, wave(beat, 1, 0.3) * -0.6, wave(beat, 1, 0.5) * 0.6), eachSide('hand', (way) => ({ shift: [way * -2.6, 4, 0.6] })), { head: { turn: [0.2, wave(beat, 0.5) * 0.3, 0] }, laughingFace: { turn: [0.15 + wave(beat, 0.25) * 0.08, 0, wave(beat, 0.5) * 0.25], shift: [0, 0, 0.4] } }),
    snap: together(eachSide('hand', (way) => ({ shift: [way * 2, 3, 0] })), { head: { turn: [-0.8, 0, 0], shift: [0, 1.2, 0] }, root: { stretch: [0.85, 1.25, 0.85] }, skirt: { stretch: [1.7, 1, 1.7] } }),
  },
  turned: { head: { glow: 0.3 }, tierLow: { stretch: [1.12, 1, 1.12] }, tierMid: { stretch: [1.12, 1, 1.12] }, tierHigh: { stretch: [1.12, 1, 1.12] } },
  sheds: { laughingFace: { throw: [2, 5, 8], spin: [3, 0.5, 1] } },
}
