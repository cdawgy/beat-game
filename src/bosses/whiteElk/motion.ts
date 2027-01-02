import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Shape } from '../../world/strikeShapes'

const headDown = (low: number, turn = 0): Keys => ({ neck: { turn: [low, turn, 0] }, head: { turn: [low * 0.2, turn * 0.5, 0] } })
const antlers = (spread: number, dip = 0): Keys => eachSide('antler', (side) => ({ turn: [dip, 0, -side * spread], glow: 0.4 }))
const legs = (front: number, rear: number, splay = 0): Keys => together(eachSide('legFront', (side) => ({ turn: [front, 0, side * splay] })), eachSide('legBack', (side) => ({ turn: [rear, 0, side * splay] })))

const pointingFrom = ([tine]: Shape[], aim: number) => (Math.sin(Math.atan2(tine.heading.x, tine.heading.z) - aim) > 0 ? -1 : 1)

const caught: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.4, width: 0.9 },
  keys: ({ shapes, isFirst, isLast, attack: { aim } }) => {
    const twisting = pointingFrom(shapes, aim)
    const grown = isFirst || isLast
    return {
      ready: together(headDown(0.8), antlers(isLast ? 0.5 : 0.3, -0.2), legs(-0.15, 0.1, 0.12), { root: { turn: [0.08, 0, grown ? 0 : twisting * 0.08], shift: [0, -0.2, 0] }, tail: { turn: [0.5, 0, 0] } }),
      strike: together(headDown(0.9), antlers(0.15, -0.1), legs(-0.25, 0.25, 0.18), grown ? eachSide('antler', (side) => ({ turn: [-0.1, -side * (isLast ? 0.7 : 0.15), side * (isLast ? 0.45 : -0.35)], glow: 1.3 })) : { [sided('antler', twisting)]: { turn: [-0.1, -twisting * 0.7, twisting * 0.5], glow: 1.4 } }, { root: { turn: [0.16, 0, grown ? 0 : -twisting * 0.1], shift: [0, -0.5, 0.4] } }),
    }
  },
}

const fan: Motion = {
  swing: 0.12,
  impact: { height: 2.6, width: 0.8, lean: 0.5 },
  keys: ({ side }) => ({
    ready: together(headDown(0.9, side * 0.7), antlers(0.2, 0.2), legs(-0.1, 0.1, 0.1), { root: { turn: [0.05, side * 0.2, side * 0.06] } }),
    strike: together(headDown(0.75, -side * 0.8), antlers(0.4), { root: { turn: [0.1, -side * 0.25, -side * 0.08] }, tail: { turn: [0, side * 0.6, 0] } }),
  }),
}

const gallop: Motion = {
  swing: 0.12,
  recover: 0.4,
  impact: { colour: '#dcecff', glow: 1.2, height: 2, width: 1.4, lean: 0.6 },
  keys: ({ shapes: [blow], side }) => ({
    ready: together(headDown(-0.25), legs(-1.1, 0.25), { root: { turn: [-0.42, 0, side * 0.05], shift: [0, 0.8, -0.4] }, tail: { turn: [-0.4, 0, 0] } }),
    strike: blow.effect === 'dash'
      ? together(headDown(0.75), antlers(0.1), legs(-0.85, 0.85), { root: { turn: [0.08, 0, 0], stretch: [0.92, 0.86, 1.25], shift: [0, -0.2, 0.6] }, tail: { turn: [-0.8, 0, 0] } })
      : together(headDown(0.45), antlers(0.25), legs(-0.2, 0.2, 0.3), { root: { turn: [0.06, 0, 0], stretch: [1.18, 0.8, 1.1] } }),
  }),
}

export const rig: Rig = {
  joints: {
    neck: { at: [0, 5.2, 1.4] },
    head: { at: [0, 7.4, 1.75], on: 'neck' },
    antlerLeft: { at: [-0.35, 7.9, 1.55], on: 'head' },
    antlerRight: { at: [0.35, 7.9, 1.55], on: 'head' },
    legFrontLeft: { at: [-0.9, 4.3, 1.05] },
    legFrontRight: { at: [0.9, 4.3, 1.05] },
    legBackLeft: { at: [-0.9, 4.4, -2.1] },
    legBackRight: { at: [0.9, 4.4, -2.1] },
    tail: { at: [0, 4.9, -3.3] },
  },
  motions: { caught, antlers: fan, gallop },
  impact: { colour: '#ff7ae0', glow: 1.5, height: 2.4, width: 0.9 },
  stride: (beat) => ({
    legFrontLeft: { turn: [wave(beat, 2) * 0.4, 0, 0] },
    legFrontRight: { turn: [-wave(beat, 2) * 0.4, 0, 0] },
    legBackLeft: { turn: [-wave(beat, 2) * 0.35, 0, 0] },
    legBackRight: { turn: [wave(beat, 2) * 0.35, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    neck: { turn: [wave(beat, 4) * 0.06, wave(beat, 8) * 0.14, 0] },
    head: { turn: [0, 0, isTurned ? 0.14 + wave(beat, 2) * 0.05 : 0] },
    tail: { turn: [wave(beat, 1) * 0.2, 0, 0] },
    ...(isTurned ? { antlerLeft: { turn: [wave(beat, 2) * 0.12, 0, wave(beat, 4) * 0.08] } } : {}),
  }),
  turning: {
    stagger: (beat) => together(headDown(0.5, wave(beat, 1) * 0.6), legs(-0.2, 0.2, 0.2), { antlerLeft: { turn: [0, 0, wave(beat, 0.25) * 0.14 + 0.25], glow: 1.4 }, root: { turn: [0, 0, wave(beat, 0.5) * 0.07] } }),
    snap: together(headDown(-0.45, 0.5), legs(-0.7, 0.2), { antlerLeft: { turn: [0, 0, -1.2], glow: 2 }, root: { turn: [-0.3, 0, 0.14], shift: [0, 0.6, 0] } }),
  },
  turned: { antlerLeft: { turn: [0.15, 0, 1.5], glow: -0.75 } },
}
