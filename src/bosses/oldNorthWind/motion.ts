import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Shape } from '../../world/strikeShapes'

const ice = { colour: '#c8dcf4', glow: 1.4 }
const pointed = ([mark]: Shape[], aim: number) => (mark.shape === 'line' ? Math.atan2(Math.sin(Math.atan2(mark.heading.x, mark.heading.z) - aim), Math.cos(Math.atan2(mark.heading.x, mark.heading.z) - aim)) : 0)

const beard = (lift: number, glow = 0): Keys => ({ beard: { turn: [-lift, 0, 0], glow } })
const head = (low: number, turn = 0, glow = 0): Keys => ({ head: { turn: [low, turn, 0], glow } })
const storm = (wide: number, tall: number, glow = 0): Keys => ({ storm: { stretch: [wide, tall, wide], glow } })

const bentArm = (side: 'Left' | 'Right', lift: number, out = 0, round = 0): Keys => ({ [`arm${side}`]: { turn: [lift, round, side === 'Left' ? -out : out] } })
const bentArms = (lift: number, out = 0, round = 0): Keys => together(bentArm('Left', lift, out, -round), bentArm('Right', lift, out, round))
const bentHand = (bend: number, spread: number, reach = 0, glow = 0): Keys => ({ handRight: { turn: [bend, 0, 0], stretch: [spread, spread, spread], shift: [0, 0, reach], glow } })

const bentHandOfFrost: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { ...ice, height: 2.4, width: 0.9 },
  keys: ({ shapes, attack: { aim }, isFirst, isLast }) => {
    const finger = pointed(shapes, aim)
    if (isFirst) {
      return {
        ready: together(bentArm('Right', -1.5, 0.35), bentHand(-0.5, 1.6), bentArm('Left', 0.3, 0.3), head(0.15), { root: { turn: [-0.15, 0.2, 0], shift: [0, 0.5, 0] } }),
        strike: together(bentArm('Right', -0.55, -0.15), bentHand(-1, 2, 0, 0.8), head(0.25), { root: { turn: [0.32, -0.1, 0], shift: [0, -0.5, 0.6] } }),
      }
    }
    if (isLast) {
      return {
        ready: together(bentArm('Right', -1.6, 0.2), bentHand(-0.7, 2.3, 0.3, 1), head(0), { root: { turn: [0.1, 0, 0] } }),
        strike: together(bentArm('Right', -0.5, -0.4), bentHand(0.5, 1.1, -0.4, 1.8), head(0.4, 0, 0.8), { root: { turn: [0.4, -0.2, 0], shift: [0, -0.6, 0.3], stretch: [1.06, 0.92, 1.06] } }),
      }
    }
    return {
      ready: together(bentArm('Right', -0.95, 0.15, finger), bentHand(-0.5, 1.7, -0.7), head(0.2, finger * 0.6), { root: { turn: [0.15, finger * 0.4, 0], shift: [0, -0.2, 0] } }),
      strike: together(bentArm('Right', -0.75, -0.1, finger), bentHand(-1.15, 1.9, 0.9, 1.4), head(0.3, finger * 0.6), { root: { turn: [0.3, finger * 0.4, 0], shift: [0, -0.45, 0.6] } }),
    }
  },
}

const bentBreath: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { ...ice, height: 3.2, width: 1.2, lean: 0.5 },
  keys: ({ shapes: [mark], side }) => {
    const full = mark.shape === 'line' ? 1 : 0.55
    return {
      ready: together(bentArms(0.25 * full, 0.35), head(-0.45 * full), beard(0.55 * full, full), storm(0.9, 1.1), { root: { turn: [-0.28 * full, side * 0.08, 0], shift: [0, 0.8 * full, -0.3], stretch: [1, 1 + 0.1 * full, 1] } }),
      strike: together(bentArms(0.5 * full, 0.55), head(0.22), beard(0.3 + 0.9 * full, full * 1.5), storm(1.18, 0.9, full), { root: { turn: [0.34 * full, -side * 0.08, 0], shift: [0, -0.4, 0.7 * full], stretch: [1, 0.94, 1.06] } }),
    }
  },
}

const bentHail: Motion = {
  swing: 0.12,
  impact: { ...ice, height: 5, width: 0.9, lean: 0.05 },
  keys: ({ shapes, side }) => {
    const shower = shapes.length > 1
    return {
      ready: together(bentArms(-2.5, shower ? 0.75 : 0.25), head(-0.45), beard(0.25), { handLeft: { turn: [0, 0, side * 0.5], glow: 1 }, handRight: { turn: [0, 0, side * 0.5], glow: 1 }, root: { turn: [-0.18, 0, side * 0.1], shift: [0, 0.6, 0] } }),
      strike: together(bentArms(-0.35, shower ? 0.5 : -0.1), head(0.3), beard(0.15), storm(1.12, 0.9), { handLeft: { stretch: [1.4, 1.4, 1.4] }, handRight: { stretch: [1.4, 1.4, 1.4] }, root: { turn: [0.25, 0, -side * 0.08], shift: [0, -0.35, 0.2] } }),
    }
  },
}

export const bentRig: Rig = {
  joints: {
    armLeft: { at: [-2.2, 5.7, -0.6] },
    armRight: { at: [2.2, 5.7, -0.6] },
    handLeft: { at: [-2.45, 2.9, 2], on: 'armLeft' },
    handRight: { at: [2.45, 2.9, 2], on: 'armRight' },
    head: { at: [0, 6.1, 1.6] },
    beard: { at: [0, 5.4, 2.6], on: 'head' },
    storm: { at: [0, 0.3, 0] },
    back: { at: [0, 5.8, -1] },
  },
  motions: { handOfFrost: bentHandOfFrost, breath: bentBreath, hail: bentHail },
  impact: { ...ice, height: 2.8, width: 1 },
  sway: (beat) => ({
    storm: { turn: [0, beat * 0.25, 0] },
    head: { turn: [wave(beat, 4) * 0.06, wave(beat, 8) * 0.14, 0] },
    beard: { turn: [wave(beat, 2) * 0.08, 0, wave(beat, 4) * 0.06] },
    armLeft: { turn: [wave(beat, 4) * 0.1, 0, 0] },
    armRight: { turn: [-wave(beat, 4) * 0.1, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(bentArms(-0.6, 0.6 + wave(beat, 0.5) * 0.1), head(-0.55), beard(0.3, 1.2), storm(1.25, 1.15, 1.2), { back: { turn: [-0.35, 0, wave(beat, 0.25) * 0.06], stretch: [1.15, 1.15, 1.15], glow: 1 }, root: { turn: [-0.3, 0, wave(beat, 0.5) * 0.05], shift: [0, 1, 0], stretch: [0.96, 1.12, 0.96] } }),
    snap: {},
  },
}

const risenArms = (drop: number, lift = 0, forward = 0, tip = 0): Keys => eachSide('arm', (side) => ({ turn: [drop, -side * forward, side * lift + tip] }))
const risenHands = (bend: number, spread: number, reach = 0, glow = 0): Keys => eachSide('hand', () => ({ turn: [bend, 0, 0], stretch: [spread, spread, spread], shift: [0, 0, reach], glow }))

const risenHandOfFrost: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { ...ice, height: 2.4, width: 0.9 },
  keys: ({ shapes, attack: { aim }, isFirst, isLast, side }) => {
    const finger = pointed(shapes, aim)
    if (isFirst) {
      return {
        ready: together(risenArms(0.2, 0.25, 0.35), risenHands(0.2, 1.3), head(-0.15), { root: { turn: [-0.18, 0, 0], shift: [0, 0.8, 0] } }),
        strike: together(risenArms(1.65, -0.15, 0.25), risenHands(0.4, 1.5, 0, 1), head(0.2), { root: { turn: [0.2, 0, 0], shift: [0, -0.5, 0.2] } }),
      }
    }
    if (isLast) {
      return {
        ready: together(risenArms(0.7, 0.3, -0.2), risenHands(0, 1.8, 0, 1), head(-0.3), { root: { turn: [-0.1, 0, 0], shift: [0, 0.6, 0] } }),
        strike: together(risenArms(1.6, -0.3, 0.9), risenHands(0.9, 1, 0, 1.8), head(0.35, 0, 0.8), { root: { turn: [0.22, 0, 0], shift: [0, -0.5, 0.2], stretch: [1.08, 0.92, 1.08] } }),
      }
    }
    return {
      ready: together(risenArms(0.9, 0, 0.1), risenHands(0, 1.4, -0.7), head(0.05, finger * 0.7), { [side > 0 ? 'armRight' : 'armLeft']: { turn: [-0.5, 0, side * 0.35] }, root: { turn: [0.05, finger * 0.7, 0] } }),
      strike: together(risenArms(1.35, -0.1, 0.35), risenHands(0.3, 1.5, 0.9, 1.4), head(0.2, finger * 0.7), { root: { turn: [0.25, finger * 0.7, 0], shift: [0, -0.3, 0.6] } }),
    }
  },
}

const risenBreath: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { ...ice, height: 3.2, width: 1.2, lean: 0.5 },
  keys: ({ shapes: [mark], side }) => {
    const full = mark.shape === 'line' ? 1 : 0.55
    return {
      ready: together(risenArms(-0.15, 0.3 * full), head(-0.4 * full), beard(0.35 * full, full), storm(0.9, 1.1), { root: { turn: [-0.2 * full, side * 0.08, 0], shift: [0, 0.8 * full, -0.3], stretch: [1, 1 + 0.08 * full, 1] } }),
      strike: together(risenArms(0.5 * full, -0.35, -0.55 * full), head(0.25), beard(0.3 + 0.8 * full, full * 1.5), storm(1.2, 0.9, full), { root: { turn: [0.34 * full, -side * 0.08, 0], shift: [0, -0.4, 0.7 * full] } }),
    }
  },
}

const risenHail: Motion = {
  swing: 0.12,
  impact: { ...ice, height: 5, width: 0.9, lean: 0.05 },
  keys: ({ shapes, side }) => {
    const shower = shapes.length > 1
    return {
      ready: together(risenArms(-0.2, shower ? 0.2 : 0.55, 0, side * 0.18), risenHands(0, 1.25, 0, 1), head(-0.4), { root: { turn: [-0.14, 0, side * 0.08], shift: [0, 0.8, 0] } }),
      strike: together(risenArms(0.6, shower ? -0.55 : -1.1, 0.2), risenHands(0.5, 1.5), head(0.3), storm(1.15, 0.88), { root: { turn: [0.22, 0, -side * 0.08], shift: [0, -0.4, 0.2] } }),
    }
  },
}

const looksUp: Motion = {
  swing: 0.1,
  recover: 0.5,
  impact: { ...ice, height: 3.4, width: 1.3, lean: 0.6 },
  keys: ({ shapes: [mark], side }) => ({
    ready: together(risenArms(-0.3, 0.15, -0.35), head(-0.6, 0, 1), beard(0.2), storm(0.9, 1.15), { root: { turn: [-0.25, side * 0.1, 0], shift: [0, 1.2, -0.6] } }),
    strike: mark.effect === 'dash'
      ? together(risenArms(0.35, -0.2, -0.95), head(0.15, 0, 0.6), beard(-0.5), storm(0.95, 0.85), { root: { turn: [0.5, -side * 0.1, 0], shift: [0, -0.4, 0.8], stretch: [0.92, 0.94, 1.2] } })
      : together(risenArms(0.1, -0.45, 0.1), risenHands(0, 1.6, 0, 1.6), head(-0.25, 0, 1), beard(0.5), storm(1.35, 0.85, 1.4), { root: { turn: [0, side * 0.5, 0], stretch: [1.14, 0.9, 1.14] } }),
  }),
}

export const risenRig: Rig = {
  joints: {
    armLeft: { at: [-2.3, 6.7, -0.3] },
    armRight: { at: [2.3, 6.7, -0.3] },
    handLeft: { at: [-4.5, 9, 1], on: 'armLeft' },
    handRight: { at: [4.5, 9, 1], on: 'armRight' },
    head: { at: [0, 8.1, 0.2] },
    beard: { at: [0, 8, 1], on: 'head' },
    storm: { at: [0, 0.3, 0] },
  },
  motions: { handOfFrost: risenHandOfFrost, breath: risenBreath, hail: risenHail, looksUp },
  impact: { ...ice, height: 3, width: 1.1 },
  sway: (beat) => ({
    storm: { turn: [0, beat * 0.6, 0] },
    head: { turn: [wave(beat, 4) * 0.05, wave(beat, 8) * 0.12, 0] },
    beard: { turn: [wave(beat, 2) * 0.07, 0, wave(beat, 4) * 0.05] },
    armLeft: { turn: [0, 0, -wave(beat, 2) * 0.1] },
    armRight: { turn: [0, 0, wave(beat, 2) * 0.1] },
  }),
  turning: {
    stagger: (beat) => together(risenArms(0.3, -0.6 + wave(beat, 0.5) * 0.1), head(-0.4), storm(1.2, 1.1, 1)),
    snap: together(risenArms(-0.25, 0.25, -0.3), risenHands(0, 1.5, 0, 2), head(-0.65, 0, 1.5), beard(0.45, 1), storm(1.5, 1.1, 1.8), { root: { turn: [-0.22, 0, 0], shift: [0, 1.4, 0], stretch: [1.08, 1.12, 1.08] } }),
    recover: 1,
  },
  turned: { head: { glow: 0.5 }, storm: { stretch: [1.12, 1, 1.12] } },
}
