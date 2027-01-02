import { eachSide, together, wave, type Keys, type Moment, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import type { Point } from '../../world/maths'
import type { Shape } from '../../world/strikeShapes'

const onShoulder: Triple = [0, 4.9, 0.1]
const inFist: Triple = [3.3, -3.6, 1.9]

const arm = (side: 1 | -1, lift: number, out = 0, long = 1): Keys => ({
  [side < 0 ? 'armLeft' : 'armRight']: { turn: [lift, 0, side * out], stretch: [1, long, long] },
  [side < 0 ? 'fistLeft' : 'fistRight']: { stretch: [long, long, long], glow: (long - 1) * 1.5 },
})
const arms = (lift: number, out = 0, long = 1): Keys => together(arm(-1, lift, out, long), arm(1, lift, out, long))

const centreOf = ([{ centre: a }, { centre: b }, { centre: c }]: Shape[]): Point => {
  const square = ({ x, z }: Point) => x * x + z * z
  const across = 2 * (a.x * (b.z - c.z) + b.x * (c.z - a.z) + c.x * (a.z - b.z))
  return {
    x: (square(a) * (b.z - c.z) + square(b) * (c.z - a.z) + square(c) * (a.z - b.z)) / across,
    z: (square(a) * (c.x - b.x) + square(b) * (a.x - c.x) + square(c) * (b.x - a.x)) / across,
  }
}

const landsAt = ({ x, z }: Point, height: number, size: number, glow = 0): Keys => ({ bell: { at: [x, height, z], stretch: [size, size, size], glow } })

const tollKeys: Motion['keys'] = ({ note, isLast, isTurned, shapes: [first] }: Moment) => {
  if (first.shape === 'circle') {
    const side = note ? 1 : -1
    const thrown = isTurned && side > 0
    return {
      ready: together(arm(side, 1, 0.7), arm(side > 0 ? -1 : 1, -0.6, 0.3), { root: { turn: [-0.15, side * 0.6, 0], shift: [0, 0.5, 0] } }),
      strike: together(arm(side, -1.15, 0.1, 1.7), arm(side > 0 ? -1 : 1, 0.6, 0.4), thrown ? landsAt(first.centre, 0.4, 1.15, 1) : {}, { root: { turn: [0.42, side * -0.45, 0], shift: [0, -0.5, 1.8] } }),
    }
  }
  const { centre, heading } = first
  if (first.shape === 'line') {
    const along = { x: centre.x + heading.x * 9, z: centre.z + heading.z * 9 }
    return {
      ready: together(arms(0.7, 0.9), { root: { turn: [-0.45, 0, 0], shift: [0, 0.6, -0.6] }, bell: { shift: isTurned ? [0, 2.5, -1] : [0, 0.5, -0.3], glow: 0.6 } }),
      strike: together(arms(0.9, 1.1), isTurned ? together(landsAt(along, 0.6, 1.4, 1.2), arm(1, -1.6, -0.2, 1.4)) : { bell: { shift: [0, -0.4, 1], stretch: [1.35, 1.35, 1.35], glow: 1.2 } }, { root: { turn: [1.05, 0, 0], shift: [0, -0.4, 2] } }),
    }
  }
  const shake = isLast ? 1.5 : 1.25
  return {
    ready: together(arms(-0.4, 1.3), { root: { turn: [0.35, 0, 0] }, bell: { stretch: [0.9, 0.9, 0.9], turn: [0, 0, -0.35] } }),
    strike: together(arms(0.3, 1.5), isTurned ? together(landsAt(centre, 0.3, shake, 2), arm(1, -1.6, -0.2, 1.4)) : { bell: { stretch: [shake, shake, shake], turn: [0, 0, 0.35], shift: [0, 0.4, 0], glow: 2 } }, { root: { turn: [0.55, 0, 0], stretch: [1.1, 0.9, 1.1] } }),
  }
}

const oneTwoToll: Motion = { swing: 0.09, recover: 0.6, faces: 'start', impact: { height: 0.8, width: 1.4, lean: 0.4 }, keys: tollKeys }

const ringsOut: Motion = {
  swing: 0.1,
  faces: 'start',
  keys: ({ note, isTurned, shapes }) => {
    const swell = 1.15 + note * 0.08
    const toll: Keys = isTurned ? landsAt(centreOf(shapes), 0.4, swell, 1) : { bell: { stretch: [swell, swell, swell], glow: 1.4 } }
    return {
      ready: together(arms(-2, 1.25, 1.15), { root: { turn: [-0.2, 0, 0], shift: [0, 0.4, 0] }, bell: { shift: isTurned ? [-1, 5, -1] : [0, 0.3, 0] }, bellsSmall: { turn: [0, 0, 0.1] } }),
      strike: together(isTurned ? arms(-1.3, -0.15, 1.5) : arms(-2.35, -0.35, 1.15), toll, { root: { turn: [isTurned ? 0.5 : 0.1, 0, 0], stretch: [1.08, 0.94, 1.08], shift: [0, 0, isTurned ? 1.4 : 0] }, clapper: { turn: [-1, 0, 0], glow: 1 }, bellsSmall: { stretch: [1.4, 1.4, 1.4], glow: 1 } }),
    }
  },
}

const tollOnYou: Motion = {
  swing: 0.12,
  recover: 0.5,
  keys: ({ side, isTurned, shapes }) => ({
    ready: together(arm(1, -2.8, 0.5, 1.2), arm(-1, 0.4, 0.5), { root: { turn: [-0.25, side * -0.35, 0] }, bell: { shift: isTurned ? [-0.6, 5.2, -1.4] : [0, 0, 0], turn: [0, 0, -0.2] } }),
    strike: together(arm(1, -1.5, isTurned ? -0.25 : -0.75, 1.35), arm(-1, -1.5, 0.15, 1.4), isTurned ? landsAt(centreOf(shapes), 0.4, 1.2, 1.4) : { bell: { turn: [0, 0, 0.45], shift: [-0.5, 0, 0], stretch: [1.2, 1.2, 1.2], glow: 1.8 } }, { root: { turn: [0.28, side * 0.35, 0], shift: [0, -0.2, 0.8] }, clapper: { turn: [-0.8, 0, 0], glow: 1.2 } }),
  }),
}

const ringsIn: Motion = {
  swing: 0.14,
  hop: 0.6,
  faces: 'start',
  keys: ({ note, isTurned, shapes }) => {
    const pull = 1.3 - note * 0.06
    return {
      ready: together(arms(-0.5, 1.9, 1.35), { root: { stretch: [1.12, 0.92, 1.12] }, bell: { shift: isTurned ? [-1, 4, -0.6] : [0, 0.9, 0], stretch: [pull, pull, pull] }, bellsSmall: { turn: [0, 0, -0.2] } }),
      strike: together(isTurned ? together(arms(-1.4, -0.25, 1.4), landsAt(centreOf(shapes), 0.2, 0.9, 1.6)) : together(arms(-2.4, -0.45, 1.1), { bell: { stretch: [0.85, 0.85, 0.85], shift: [0, -0.4, 0], glow: 2 } }), { root: { turn: [isTurned ? 0.55 : 0.2, 0, 0], stretch: [0.94, 1.04, 0.94], shift: [0, -0.3, isTurned ? 1.4 : 0] }, clapper: { turn: [-1.2, 0, 0], glow: 1.4 } }),
    }
  },
}

const legs = (beat: number): Keys => ({ legs: { turn: [wave(beat, 2) * 0.06, wave(beat, 2) * 0.12, 0] } })

export const rig: Rig = {
  joints: {
    bell: { at: onShoulder },
    clapper: { at: [0, 5.2, 1.2] },
    armLeft: { at: [-2.1, 4.35, 0] },
    armRight: { at: [2.1, 4.35, 0] },
    fistLeft: { at: [-2.9, 1.3, 1.1], on: 'armLeft' },
    fistRight: { at: [2.9, 1.3, 1.1], on: 'armRight' },
    bellsSmall: { at: [0, 4.8, -0.2] },
    legs: { at: [0, 1.9, 0] },
  },
  motions: { oneTwoToll, ringsOut, tollOnYou, ringsIn },
  impact: { colour: '#ffc060', glow: 1.8, height: 1.5, width: 1.2, lean: 0.2 },
  stride: (beat) => together(legs(beat), eachSide('arm', (side) => ({ turn: [side * wave(beat, 2) * 0.18, 0, 0] }))),
  sway: (beat, isTurned) => ({
    clapper: { turn: [wave(beat, 2) * 0.35, 0, 0] },
    bellsSmall: { turn: [0, 0, wave(beat, 2) * 0.07] },
    bell: { turn: [isTurned ? wave(beat, 2) * 0.25 : 0, 0, isTurned ? 0 : wave(beat, 4) * 0.06] },
  }),
  turning: {
    stagger: (beat) => together(arms(-2.2, -0.3, 1.2), { root: { turn: [0.2, 0, wave(beat, 1) * 0.16] }, bell: { shift: [wave(beat, 0.5) * 0.35, 0.5, 0], turn: [0, wave(beat, 2) * 0.6, wave(beat, 0.5) * 0.25], glow: 1.5 } }),
    snap: together(arm(-1, -0.2, 1.5), arm(1, -2, 0.7, 1.3), { root: { turn: [-0.25, 0, 0], stretch: [1.15, 0.9, 1.15] }, bell: { shift: [1.2, 6.5, -1.5], stretch: [1.25, 1.25, 1.25], glow: 2 } }),
  },
  turned: { bell: { shift: inFist, turn: [0.15, 0, -0.5] }, armRight: { turn: [-0.35, 0, 0.12] } },
}
