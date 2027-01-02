import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

export const mirrorTurns = [-1.45, -0.95, -0.45, 0.45, 0.95, 1.45]
const pairs = 3

const sideOf = (index: number) => (mirrorTurns[index] < 0 ? -1 : 1)
const pairOf = (index: number) => Math.min(index, mirrorTurns.length - 1 - index)

const glasses = (key: (side: number, pair: number) => Keys[string]): Keys => Object.fromEntries(mirrorTurns.map((_, index) => [`mirror${index}`, key(sideOf(index), pairOf(index))]))

const spread = (by: number, glow = 0): Keys => glasses((side) => ({ shift: [side * by, by * 0.4, 0], glow }))

const closed = (upTo: number, newest: number): Keys =>
  glasses((side, pair) => (pair > upTo ? { shift: [side * 0.9, 0.4, 0] } : { shift: [side * -0.5, -0.9, 2.4], turn: [0, side * -0.7, 0], stretch: pair === newest ? [1.5, 1.5, 1.5] : [1.15, 1.15, 1.15], glow: pair === newest ? 1.6 : 0.4 }))

const reflections: Motion = {
  swing: 0.11,
  recover: 0.7,
  faces: 'start',
  impact: { height: 5, width: 0.4 },
  keys: ({ note, notes, isFirst, isLast }) => {
    const pair = isLast ? pairs - 1 : Math.round((note / Math.max(1, notes - 1)) * (pairs - 1))
    const held: Keys = { mirrorArm: { turn: [0, -0.95, 0] }, freeArm: { turn: [-0.3, 0, -0.7] }, head: { turn: [0.15, 0.25, 0] } }
    const shown: Keys = { mirrorArm: { turn: [-0.55, -0.25, 0.25], shift: [0.4, 0.2, 0.6] }, handMirror: { stretch: [2.3, 2.3, 2.3], glow: 0.3 }, freeArm: { turn: [0.4, 0, -1.4] }, head: { turn: [-0.2, 0, 0] }, root: { turn: [0.16, 0, 0], shift: [0, 0, 1] } }
    return {
      ready: together(isFirst ? spread(1.1) : closed(pair - 1, -1), held),
      strike: together(closed(pair, pair), isLast ? shown : together(held, { mirrorArm: { turn: [-0.2, -0.7, 0], shift: [0, 0.4, 0] }, handMirror: { glow: 0.2 }, root: { shift: [0, 0.5, 0] } })),
    }
  },
}

const crossedBeams: Motion = {
  swing: 0.1,
  keys: ({ side }) => ({
    ready: together(spread(-0.35), { mirrorArm: { turn: [-0.35, -1.35, 0] }, freeArm: { turn: [-0.35, 1.35, 0] }, head: { turn: [0.3, 0, 0] }, root: { stretch: [0.9, 1.06, 0.9], turn: [0, side * 0.3, 0] } }),
    strike: together(spread(1.2, 0.8), { mirrorArm: { turn: [-0.2, 0.75, 0.9], stretch: [1.35, 1.35, 1.35] }, freeArm: { turn: [-0.2, -0.75, -0.9], stretch: [1.35, 1.35, 1.35] }, head: { turn: [-0.3, 0, 0] }, skirt: { stretch: [1.15, 0.95, 1.15] }, root: { turn: [0.1, side * -0.2, 0] } }),
  }),
}

const mirrorShot: Motion = {
  swing: 0.12,
  recover: 0.6,
  keys: ({ side }) => ({
    ready: together(glasses((way) => ({ shift: [way * -0.4, 0, -0.5] })), { root: { turn: [0, side * 1.7, 0] }, head: { turn: [0, side * -1.1, 0] }, mirrorArm: { turn: [-1.2, -1.2, 0] }, handMirror: { stretch: [1.4, 1.4, 1.4] }, train: { turn: [0.25, 0, 0] } }),
    strike: together(glasses((way) => ({ turn: [0, way * side * 0.9, 0], glow: way === side ? 1.5 : 0.2 })), { root: { turn: [0.12, side * 0.5, 0] }, head: { turn: [0, side * -0.3, 0] }, mirrorArm: { turn: [-1, -0.5, 0], shift: [0, 0.3, 0.4] }, handMirror: { stretch: [2.3, 2.3, 2.3], glow: 0.4 }, train: { turn: [0.5, 0, 0] } }),
  }),
}

const spokes: Motion = {
  swing: 0.14,
  hop: 0.5,
  faces: 'start',
  keys: ({ note }) => {
    const arms = (lift: number, out: number): Keys => ({ mirrorArm: { turn: [lift, 0, out] }, freeArm: { turn: [lift, 0, -out] } })
    return {
      ready: together(arms(0.3, -0.4), spread(-0.5), { skirt: { turn: [0, note * 1.05 - 0.8, 0], stretch: [1.3, 0.75, 1.3], shift: [0, 0.4, 0] }, root: { stretch: [1, 0.92, 1], turn: [0, -0.5, 0] } }),
      strike: together(arms(-0.4, 1.3), spread(1.5, 1), { skirt: { turn: [0, note * 1.05 + 0.5, 0], stretch: [1.55, 0.85, 1.55], glow: 0.9 }, root: { stretch: [0.95, 1.1, 0.95], turn: [0, 0.5, 0] } }),
    }
  },
}

const bob = (beat: number): Keys => Object.fromEntries(mirrorTurns.map((_, index) => [`mirror${index}`, { shift: [0, wave(beat, 4, index * 0.6) * 0.18, 0] as Triple }]))

export const rig: Rig = {
  joints: {
    skirt: { at: [0, 3.4, 0] },
    head: { at: [0, 5.1, 0] },
    mirrorArm: { at: [0.68, 4.95, 0] },
    freeArm: { at: [-0.68, 4.95, 0] },
    handMirror: { at: [1.95, 5.35, 1.05], on: 'mirrorArm' },
    train: { at: [0, 4.9, -0.6] },
    ...Object.fromEntries(mirrorTurns.map((turn, index) => [`mirror${index}`, { at: [Math.sin(turn) * 2.9, 4.6 + Math.cos(turn) * 1.9, -1.1] as Triple }])),
  },
  motions: { reflections, crossedBeams, mirrorShot, spokes },
  impact: { colour: '#ff8ad0', glow: 1.7, height: 3, width: 0.6 },
  sway: (beat) => ({ ...bob(beat), train: { turn: [Math.abs(wave(beat, 4)) * 0.08, 0, wave(beat, 4) * 0.05] } }),
  turning: {
    stagger: (beat) => together(spread(0.6), { mirrorArm: { turn: [0, -0.95, 0] }, handMirror: { turn: [0, 0, wave(beat, 0.5) * 0.5], stretch: [1.5, 1.5, 1.5], glow: 0.4 }, freeArm: { turn: [-1.6, 0.9, 0] }, head: { turn: [0.5, 0, wave(beat, 1) * 0.2] }, root: { turn: [0.1, wave(beat, 2) * 0.3, 0] } }),
    snap: together(spread(1.8, 1.5), { mirrorArm: { turn: [0, 0.8, 1.4] }, freeArm: { turn: [-1.8, 1, 0] }, root: { turn: [0.15, 0, 0], stretch: [1.1, 0.9, 1.1] } }),
  },
  turned: { root: { turn: [0, Math.PI, 0] }, head: { turn: [0.35, 0, 0] }, freeArm: { turn: [-1.7, 1, 0] }, train: { turn: [0.15, 0, 0], stretch: [0.75, 0.62, 0.8] } },
  sheds: { handMirror: { throw: [5, 5, 3], spin: [2, 0.5, 2.5], rests: 0.3 } },
}
