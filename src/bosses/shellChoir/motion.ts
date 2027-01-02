import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { spiralWay } from './rules'

const mouthNames = ['mouthFront', 'mouthRight', 'mouthLeft']

const mouths = (wide: number, out = 0, glow = 0, only?: number): Keys =>
  Object.fromEntries(mouthNames.map((name, index) => [name, only === undefined || only === index ? { stretch: [wide, wide, wide] as [number, number, number], shift: [index === 1 ? out * 0.85 : index === 2 ? -out * 0.85 : 0, 0, index ? out * 0.52 : out] as [number, number, number], glow } : undefined]))
const whorls = (low: number, middle: number, high: number): Keys => ({ whorlLow: { turn: [0, low, 0] }, whorlMiddle: { turn: [0, middle, 0] }, whorlHigh: { turn: [0, high, 0] } })
const fans = (fold: number, wide = 1): Keys => eachSide('fan', (way) => ({ turn: [0, way * fold, 0], stretch: [wide, wide, 1] }))
const spire = (rise: number, pitch = 0): Keys => ({ spire: { shift: [0, rise, 0], turn: [pitch, 0, 0] } })

const closingRings: Motion = {
  swing: 0.1,
  impact: { colour: '#60fff0', glow: 1.6, height: 3.4, width: 0.7 },
  keys: ({ note, side }) => ({
    ready: together(mouths(1.6, 0.2, 0.8), fans(-0.2), spire(0.5), whorls(0, 0, side * 0.15), { root: { turn: [-0.14, 0, 0], shift: [0, 0.6, 0], stretch: [0.94, 1.1, 0.94] } }),
    strike: together(mouths(1.5, 0.2, 0.6), mouths(0.25, -0.15, -0.5, note % 3), fans(0.15), spire(-0.3), { root: { turn: [0.1, 0, side * -0.08], stretch: [1.14, 0.86, 1.14] } }),
  }),
}

const threeMouths: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'nothing',
  impact: { height: 2.4, width: 0.8 },
  keys: ({ note }) => ({
    ready: together(mouths(0.75, -0.5), fans(0.35, 0.9), whorls(-0.25, 0.25, -0.25), { root: { turn: [0, note * 0.3 - 0.35, 0], stretch: [0.9, 1.08, 0.9] } }),
    strike: together(mouths(1.5, 0.65, 1.4), fans(-0.35, 1.15), whorls(0.25, -0.25, 0.25), { root: { turn: [0, note * 0.3 + 0.15, 0], stretch: [1.12, 0.92, 1.12] } }),
  }),
}

const roundYou: Motion = {
  swing: 0.1,
  impact: { colour: '#ffb0e0', glow: 1.6, height: 3, width: 0.7 },
  keys: ({ shapes, side }) => {
    const isSlam = shapes.length === 1
    return {
      ready: together(fans(-1.25, 0.65), mouths(0.7), spire(0.2, -0.2), { root: { turn: [isSlam ? -0.28 : -0.1, 0, side * 0.1], shift: [0, isSlam ? 1.2 : 0.4, 0] } }),
      strike: together(fans(0.25, 1.4), mouths(1.5, 0.2, 1), spire(isSlam ? 0 : 0.9, isSlam ? 0.35 : 0), { root: { turn: [isSlam ? 0.22 : 0, 0, side * -0.1], shift: [0, -0.25, 0], stretch: isSlam ? [1.15, 0.84, 1.15] : [1.04, 1.04, 1.04] } }),
    }
  },
}

const spiral: Motion = {
  swing: 0.14,
  recover: 0.7,
  faces: 'nothing',
  impact: { colour: '#60fff0', glow: 1.7, height: 1.8, width: 1.1, lean: 0.8 },
  keys: ({ note, notes, attack: { roll } }) => {
    const way = spiralWay(roll)
    const turnedBy = (whorl: number) => way * Math.max(0, note - whorl + 1) * (Math.PI / 2)
    const wound = way * -0.7
    const share = note / Math.max(1, notes - 1)
    return {
      ready: together(whorls(turnedBy(1) + wound, turnedBy(2) - wound, turnedBy(3) + wound), spire(-1.1 + share * 1.2), fans(-0.5, 0.85), mouths(0.8), { root: { stretch: [1.08, 0.88, 1.08] } }),
      strike: together(whorls(turnedBy(0), turnedBy(1), turnedBy(2)), spire(share * 1.4), fans(0.1, 1.2), mouths(1.35, 0.25, 1.2, note % 3), { root: { turn: [0, 0, way * -0.08], stretch: [0.94, 1.12, 0.94] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    whorlLow: { at: [0, 1.7, 0] },
    whorlMiddle: { at: [0, 3.5, 0] },
    whorlHigh: { at: [0, 5.2, 0] },
    spire: { at: [0, 6.1, 0], on: 'whorlHigh' },
    mouthFront: { at: [0, 3.55, 1.5], on: 'whorlMiddle' },
    mouthLeft: { at: [-1.55, 1.9, 0.95], on: 'whorlLow' },
    mouthRight: { at: [1.55, 1.9, 0.95], on: 'whorlLow' },
    fanLeft: { at: [-1.1, 3.1, -0.65] },
    fanRight: { at: [1.1, 3.1, -0.65] },
  },
  motions: { closingRings, threeMouths, roundYou, spiral },
  impact: { colour: '#ffb0e0', glow: 1.6, height: 2.6, width: 0.8 },
  sway: (beat) => ({
    spire: { turn: [0, 0, wave(beat, 4) * 0.07] },
    fanLeft: { turn: [0, wave(beat, 2) * 0.1, 0] },
    fanRight: { turn: [0, -wave(beat, 2) * 0.1, 0] },
    mouthFront: { stretch: [1, 1 + wave(beat, 1) * 0.06, 1] },
  }),
  turning: {
    stagger: (beat) => together(whorls(wave(beat, 1) * 0.3, -wave(beat, 1) * 0.3, wave(beat, 0.5) * 0.25), fans(-0.5), spire(0, wave(beat, 0.5) * 0.15), { mouthLeft: { shift: [wave(beat, 0.25) * 0.12, 0, 0], turn: [0, 0, wave(beat, 0.5) * 0.35], glow: 1.5 }, root: { turn: [0, 0, wave(beat, 0.5) * 0.06] } }),
    snap: together(mouths(1.6, 0.3, 1, 0), fans(0.4, 1.3), spire(1), { root: { turn: [-0.15, 0, -0.18], shift: [0, 0.8, 0], stretch: [1.1, 1.15, 1.1] } }),
  },
  turned: { whorlMiddle: { turn: [0, 0, -0.08] }, whorlHigh: { turn: [0.1, 0, 0.32] }, spire: { turn: [0, 0, 0.3] }, fanLeft: { turn: [0, -0.5, 0.75], stretch: [0.75, 0.75, 1] } },
  sheds: { mouthLeft: { throw: [-6, 7, 4], spin: [2.4, 1, 1.5], rests: 0.5 } },
}
