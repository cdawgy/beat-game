import { eachSide, together, wave, type Keys, type Motion, type Moment, type Rig } from '../../scene/creatures/rig/rig'

const day = Math.PI / 6
const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))
const sweepOf = ({ shapes: [{ heading }], attack: { aim } }: Moment) => turnBetween(aim, Math.atan2(heading.x, heading.z))

const hand = (side: number, lift: number, out: number): Keys => ({ [side > 0 ? 'armRight' : 'armLeft']: { turn: [lift, 0, side * out] } })
const wheel = (turn: number, glow: number, size = 1): Keys => ({ calendar: { turn: [0, 0, turn], stretch: [size, size, 1] }, days: { glow } })

const calendar: Motion = {
  swing: 0.1,
  recover: 0.7,
  faces: 'nothing',
  impact: { colour: '#58e0ff', glow: 1.5, height: 2.8, width: 0.8 },
  keys: ({ note, isLast, side, attack: { roll } }) => {
    const way = roll < 0.5 ? -1 : 1
    const at = (days: number) => -way * days * day
    return isLast && note > 0
      ? {
          ready: together(wheel(at(note), 1.6, 1.2), { head: { turn: [-0.45, 0, 0], shift: [0, 0.4, 0] }, root: { shift: [0, 0.6, 0], stretch: [0.95, 1.08, 0.95] } }),
          strike: together(wheel(at(note + 3), 2.6, 1.3), hand(-1, 0.5, 0.4), hand(1, 0.5, 0.4), { head: { turn: [0.6, 0, 0], shift: [0, -0.5, 0.5] }, root: { stretch: [1.12, 0.88, 1.12] } }),
        }
      : {
          ready: together(wheel(at(note), 0.6, 1.08), { head: { turn: [-0.15, way * -0.35, 0] }, root: { turn: [0, 0, side * -0.04] } }),
          strike: together(wheel(at(note + 2), 2, 1.18), { head: { turn: [0.15, way * 0.35, 0], shift: [0, -0.2, 0.3] }, root: { turn: [0, 0, side * 0.04], shift: [0, -0.25, 0], stretch: [1.04, 0.95, 1.04] } }),
        }
  },
}

const stare: Motion = {
  swing: 0.1,
  faces: 'start',
  impact: { colour: '#58e0ff', glow: 1.8, height: 3.4, width: 0.5 },
  keys: (moment) => {
    const angle = sweepOf(moment)
    return {
      ready: together({ head: { turn: [-0.2, angle - 0.3, 0], shift: [0, 0.35, 0], glow: 0.4 }, days: { glow: 0.5 } }, hand(1, 0, 0.15), hand(-1, 0, 0.15)),
      strike: { head: { turn: [0.25, angle, 0], shift: [0, -0.1, 0.9], stretch: [1.1, 1.1, 1.1], glow: 1 }, root: { turn: [0.06, angle * 0.15, 0] } },
    }
  },
}

const beStill: Motion = {
  swing: 0.14,
  recover: 0.7,
  impact: { colour: '#e0b02c', glow: 1.6, height: 2.6, width: 1 },
  keys: ({ isLast, side }) => {
    const ways = isLast ? [-1, 1] : [side]
    return {
      ready: together(...ways.map((way) => hand(way, -1.15, 0.9)), { head: { turn: [-0.2, 0, side * 0.06] }, root: { shift: [0, 0.5, 0], stretch: isLast ? [0.94, 1.1, 0.94] : [1, 1.03, 1] } }),
      strike: together(...ways.map((way) => hand(way, 0.55, 0.35)), { head: { turn: [0.3, 0, 0], shift: [0, -0.2, 0.3] }, root: { turn: [0.08, 0, 0], shift: [0, -0.2, 0], stretch: isLast ? [1.15, 0.86, 1.1] : [1.03, 0.95, 1.03] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    armLeft: { at: [-2.25, 6, -0.3] },
    armRight: { at: [2.25, 6, -0.3] },
    head: { at: [0, 6.7, 0.5] },
    calendar: { at: [0, 7, -2.1] },
    days: { at: [0, 7, -2.1], on: 'calendar' },
  },
  motions: { calendar, stare, beStill },
  impact: { colour: '#e0b02c', glow: 1.5, height: 2.8, width: 1 },
  sway: (beat) => ({ head: { turn: [0, wave(beat, 16) * 0.08, 0] }, days: { glow: Math.max(0, wave(beat, 1)) * 0.2 } }),
  turning: {
    stagger: (beat) => together(hand(-1, -0.6, 1 + wave(beat, 0.5) * 0.2), hand(1, -0.6, 1 - wave(beat, 0.5) * 0.2), wheel(beat * 1.6, 2), { head: { turn: [-0.35, wave(beat, 0.5) * 0.25, 0] }, root: { turn: [0, 0, wave(beat, 0.25) * 0.04], stretch: [1.05, 0.96, 1.05] } }),
    snap: {},
  },
}

const arm = (side: 'Left' | 'Right', lift: number, out: number): Keys => ({ [`arm${side}`]: { turn: [lift, 0, side === 'Right' ? out : -out] } })
const fists = (size: number, glow: number): Keys => eachSide('fist', () => ({ stretch: [size, size, size], glow }))
const legs = (left: number, right: number): Keys => ({ legLeft: { turn: [left, 0, 0] }, legRight: { turn: [right, 0, 0] } })

const pointsBack: Motion = {
  swing: 0.12,
  recover: 0.7,
  faces: 'start',
  impact: { colour: '#58e0ff', glow: 1.5, height: 2.8, width: 0.8 },
  keys: ({ note, isLast, attack: { roll } }) => {
    const way = roll < 0.5 ? -1 : 1
    const point = way > 0 ? 'Right' : 'Left'
    const other = way > 0 ? 'Left' : 'Right'
    return isLast && note > 0
      ? {
          ready: together(arm('Left', -2.7, 0.4), arm('Right', -2.7, 0.4), fists(1.25, 0.8), { head: { turn: [-0.35, 0, 0] }, root: { shift: [0, 1, 0], stretch: [0.94, 1.08, 0.94] } }),
          strike: together(arm('Left', 2.3, 0.35), arm('Right', 2.3, 0.35), fists(0.8, 1.8), { head: { turn: [0.35, 0, 0] }, root: { turn: [0.2, 0, 0], shift: [0, -0.5, 0], stretch: [1.1, 0.9, 1.1] } }),
        }
      : {
          ready: together(arm(point, 2.2, 0.7), fists(1, 0), { [`fist${point}`]: { stretch: [1.35, 1.35, 1.35], glow: 1 } }, { head: { turn: [0, way * 0.8, 0] }, root: { turn: [0, way * 0.45, 0] } }),
          strike: together(arm(point, 1.5, 1.35), arm(other, -0.3, 0.2), { [`fist${point}`]: { stretch: [0.75, 0.75, 0.75], glow: 2.2 } }, { head: { turn: [0.15, way * 0.3, 0] }, root: { turn: [0.06, way * 0.15, 0], shift: [0, -0.3, 0] } }),
        }
  },
}

const glares: Motion = {
  swing: 0.1,
  faces: 'start',
  impact: { colour: '#58e0ff', glow: 1.8, height: 3.4, width: 0.5 },
  keys: (moment) => {
    const angle = sweepOf(moment)
    return {
      ready: together(arm('Left', 0.4, 0.5), arm('Right', 0.4, 0.5), { root: { turn: [-0.1, angle - 0.25, 0], shift: [0, 0.5, 0] }, head: { turn: [-0.15, -0.2, 0], glow: 0.5 } }),
      strike: together(arm('Left', -0.4, 0.25), arm('Right', -0.4, 0.25), { root: { turn: [0.14, angle, 0] }, head: { turn: [0.2, 0.1, 0], shift: [0, 0, 0.8], stretch: [1.15, 1.15, 1.15], glow: 1.2 } }),
    }
  },
}

const presses: Motion = {
  swing: 0.14,
  recover: 0.7,
  impact: { colour: '#e0b02c', glow: 1.6, height: 2.6, width: 1.2 },
  keys: ({ isLast }) => ({
    ready: together(arm('Left', -2.4, 0.3), arm('Right', -2.4, 0.3), fists(1.15, 0.5), { head: { turn: [-0.2, 0, 0] }, root: { turn: [-0.14, 0, 0], shift: [0, isLast ? 1.4 : 0.6, 0] } }),
    strike: together(arm('Left', -0.4, 0.15), arm('Right', -0.4, 0.15), fists(1.3, 1.4), { head: { turn: [0.25, 0, 0] }, root: { turn: [0.3, 0, 0], shift: [0, -0.4, 0.5], stretch: isLast ? [1.14, 0.86, 1.1] : [1.04, 0.94, 1.04] } }),
  }),
}

const standsUp: Motion = {
  swing: 0.16,
  hop: 0.8,
  impact: { colour: '#e0b02c', glow: 1.5, height: 2.4, width: 1.3, lean: 0.8 },
  keys: ({ shapes, side }) => {
    const [blow] = shapes
    if (blow.effect === 'shot')
      return {
        ready: together(arm('Left', -0.6, 1.1), arm('Right', -0.6, 1.1), { root: { shift: [0, 1.2, 0], turn: [0, side * -0.4, 0] }, [side > 0 ? 'legRight' : 'legLeft']: { turn: [-0.9, 0, 0] } }),
        strike: together(arm('Left', 0.2, 1.3), arm('Right', 0.2, 1.3), fists(1.2, 1.5), { root: { turn: [0, side * 0.4, 0], shift: [0, -0.4, 0], stretch: [1.12, 0.88, 1.12] } }),
      }
    const stride = { turn: [0.18, 0, 0] as [number, number, number], stretch: [1, 0.96, 1.08] as [number, number, number] }
    return {
      ready: together(legs(1, -0.25), arm('Left', -0.5, 0.4), arm('Right', 0.9, 0.4), { root: { turn: [0.3, 0, side * 0.08], shift: [0, 0, -1] }, head: { turn: [-0.25, 0, 0] } }),
      strike: together(legs(-0.9, 0.5), arm('Left', 0.8, 0.35), arm('Right', -1.1, 0.35), { root: blow.effect === 'leap' ? { ...stride, at: [blow.centre.x, 0, blow.centre.z] } : { ...stride, shift: [0, 0, 0.8] } }),
    }
  },
}

export const risenRig: Rig = {
  joints: {
    armLeft: { at: [-2.9, 9, 0] },
    armRight: { at: [2.9, 9, 0] },
    fistLeft: { at: [-4.5, 6.9, 0.3], on: 'armLeft' },
    fistRight: { at: [4.5, 6.9, 0.3], on: 'armRight' },
    legLeft: { at: [-0.85, 5.3, 0] },
    legRight: { at: [0.85, 5.3, 0] },
    head: { at: [0, 10, 0.4] },
  },
  motions: { calendar: pointsBack, stare: glares, beStill: presses, standsUp },
  impact: { colour: '#e0b02c', glow: 1.5, height: 2.8, width: 1.2 },
  stride: (beat) => together(legs(wave(beat, 2) * 0.4, -wave(beat, 2) * 0.4), arm('Left', -wave(beat, 2) * 0.2, 0), arm('Right', wave(beat, 2) * 0.2, 0)),
  sway: (beat) => ({ head: { turn: [wave(beat, 8) * 0.05, wave(beat, 16) * 0.12, 0] }, fistLeft: { turn: [wave(beat, 4) * 0.08, 0, 0] }, fistRight: { turn: [-wave(beat, 4) * 0.08, 0, 0] } }),
  turning: {
    stagger: () => ({}),
    snap: together(arm('Left', -0.5, 1.2), arm('Right', -0.5, 1.2), fists(1.3, 1.5), { root: { shift: [0, 1.6, 0], stretch: [0.96, 1.1, 0.96] }, head: { turn: [-0.45, 0, 0], glow: 1 } }),
  },
}
