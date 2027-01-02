import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Shape } from '../../world/strikeShapes'

const pairs = ['armUpper', 'armMiddle', 'armLower']

const wrapped = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))
const along = ({ heading }: Shape, from: number) => wrapped(Math.atan2(heading.x, heading.z) - from)

const raised = (name: string, lift: number, forward = 0, out = 0): Keys => eachSide(name, (side) => ({ turn: [0, side * -forward, side * lift], shift: [side * out, 0, 0] }))
const allArms = (lift: number, forward = 0): Keys => together(...pairs.map((name) => raised(name, lift, forward)))

const writesABar: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.6, width: 0.7 },
  keys: ({ note, notes, attack: { aim } }) => {
    const south = -wrapped(aim)
    const pendulum = (column: number): Keys => ({ pendulum: { turn: [0, 0, -0.9 + column * 0.6], glow: 0.7 } })
    const column = Math.round((3 * note) / Math.max(1, notes - 1))
    const stabbing = pairs[note % pairs.length]
    return {
      ready: together(allArms(0.75), pendulum(column), { root: { turn: [-0.08, south, 0], shift: [0, 0.8, 0] }, bell: { shift: [0, 0.3, 0] } }),
      strike: together(allArms(0.45), raised(stabbing, -1, 1.1, 0.7), pendulum(Math.min(3, column + 0.6)), { root: { turn: [0.14, south, 0], shift: [0, -0.35, 0] }, [`${stabbing}Left`]: { glow: 1.6 }, [`${stabbing}Right`]: { glow: 1.6 }, face: { glow: 0.5 } }),
    }
  },
}

const secondHand: Motion = {
  swing: 0.08,
  recover: 0.4,
  faces: 'start',
  impact: { height: 3.5, width: 0.6, lean: 0.05 },
  keys: ({ shapes: [struck], attack: { aim } }) => {
    if (struck.shape === 'circle') {
      return {
        ready: together(allArms(0.2), { root: { stretch: [0.95, 1.08, 0.95] }, hands: { turn: [0, 0, 0.7] } }),
        strike: together(allArms(-0.35), { root: { stretch: [1.18, 0.82, 1.18] }, hands: { turn: [0, 0, -0.1], glow: 1 }, bell: { shift: [0, -0.35, 0] } }),
      }
    }
    const heading = along(struck, aim)
    return {
      ready: together(raised('armMiddle', 0.4, -0.4), { root: { turn: [-0.05, heading - 0.35, 0] }, hands: { turn: [0, 0, 1.4], glow: 0.6 }, pendulum: { turn: [0, 0, 0.5] } }),
      strike: together(raised('armMiddle', 0, 1.35), raised('armUpper', -0.35), { root: { turn: [0.08, heading, 0] }, hands: { turn: [0, 0, -0.2], stretch: [1.3, 1.3, 1], glow: 1.6 }, face: { glow: 0.4 }, pendulum: { turn: [0, 0, -0.5] } }),
    }
  },
}

const threeHands: Motion = {
  swing: 0.1,
  faces: 'start',
  impact: { height: 3, width: 0.6, lean: 0.05 },
  keys: ({ side, shapes: [first], attack: { aim } }) => {
    const heading = along(first, aim)
    const spread: Keys = { armUpperRight: { turn: [0, 0, 0.8], shift: [0.6, 0.5, 0] }, armMiddleLeft: { turn: [0, 0, 0.1], shift: [-1, 0, 0] }, armLowerRight: { turn: [0, 0, -0.5], shift: [0.8, -0.3, 0] } }
    const chopped: Keys = { armUpperRight: { turn: [0.9, -0.8, -0.7], shift: [0.2, -0.4, 0.6], glow: 1.6 }, armMiddleLeft: { turn: [0.6, 0.9, 0.9], shift: [-0.2, -0.5, 0.6], glow: 1.6 }, armLowerRight: { turn: [0.3, -1.1, -0.6], glow: 1.6 } }
    return {
      ready: together(spread, { root: { turn: [-0.1, heading - side * 0.25, 0], shift: [0, 0.5, 0] }, hands: { turn: [0, 0, side * 0.9], stretch: [0.8, 0.8, 1] } }),
      strike: together(chopped, { root: { turn: [0.16, heading, 0], shift: [0, -0.4, 0], stretch: [1.08, 0.93, 1.08] }, hands: { turn: [0, 0, side * -0.6], stretch: [1.25, 1.25, 1], glow: 1.4 }, bell: { glow: 0.8 } }),
    }
  },
}

const arms = { upper: [1.3, 6.2, -0.15], middle: [1.55, 5.4, -0.2], lower: [0.5, 3.6, -0.1] } as const

export const rig: Rig = {
  joints: {
    face: { at: [0, 5.4, 0] },
    hands: { at: [0, 5.4, 0.4], on: 'face' },
    bell: { at: [0, 7.2, 0], on: 'face' },
    ...Object.fromEntries(Object.entries(arms).flatMap(([row, [x, y, z]]) => {
      const name = `arm${row[0].toUpperCase()}${row.slice(1)}`
      return [[`${name}Left`, { at: [-x, y, z] }], [`${name}Right`, { at: [x, y, z] }]]
    })),
    pendulum: { at: [0, 3.9, -0.5] },
  },
  motions: { writesABar, secondHand, threeHands },
  impact: { colour: '#8fffd0', glow: 1.5, height: 2.6, width: 0.7, lean: 0.2 },
  sway: (beat, isTurned) => ({
    pendulum: { turn: [0, 0, wave(beat, isTurned ? 3 : 2) * 0.35] },
    ...together(raised('armUpper', wave(beat, 4) * 0.12), raised('armMiddle', wave(beat, 4, 1) * 0.1), raised('armLower', wave(beat, 4, 2) * 0.08)),
    hands: { turn: [0, 0, -Math.floor(beat / (isTurned ? 2 : 1)) * (Math.PI / 6)] },
  }),
  turning: {
    stagger: (beat) => together(allArms(0.6 + wave(beat, 0.5) * 0.5), { root: { turn: [0, 0, wave(beat, 1) * 0.15] }, hands: { turn: [0, 0, beat * 5], glow: 1.5 }, pendulum: { turn: [0, 0, wave(beat, 0.5) * 0.9] }, bell: { shift: [0, 0.3 + wave(beat, 0.25) * 0.15, 0] } }),
    snap: together(allArms(1), { root: { stretch: [1.15, 0.88, 1.15] }, face: { turn: [0, 0, 0.5], glow: 1 }, bell: { shift: [0, 0.9, 0], turn: [0, 0, 0.5] } }),
  },
  turned: {
    face: { turn: [0.1, 0, 0.24] },
    bell: { turn: [0, 0, 0.3], shift: [0.2, -0.2, 0] },
    ...raised('armLower', -0.45),
  },
  sheds: { pendulum: { throw: [4, 5, -6], spin: [4, 1, 2], rests: 0.7 } },
}
