import { eachSide, sided, together, wave, type Keys, type Moment, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const scythes = (lift: number, out: number, reach = 1): Keys => eachSide('scythe', (side) => ({ turn: [lift, side * out, 0], stretch: [reach, reach, reach] }))
const petals = (raise: number, fold = 0, spread = 1): Keys => eachSide('petals', (side) => ({ turn: [0, side * fold, side * raise], stretch: [spread, spread, spread] }))

const quartering = ({ side }: Moment) => ({
  ready: together(scythes(-0.95, -0.85, 1.1), petals(0.25), { head: { turn: [0.35, 0, 0], glow: 0.6 }, root: { turn: [-0.1, side * -0.4, 0], shift: [0, 0.5, 0] } }),
  strike: together(scythes(0.35, 1.5, 1.35), petals(-0.2, 0, 1.15), { head: { turn: [-0.25, 0, 0] }, root: { turn: [0.15, side * 0.4, 0], shift: [0, -0.3, 0] }, abdomen: { turn: [-0.3, 0, 0] } }),
})

const pouncing = ({ shapes: [mark], side }: Moment) => {
  if (mark.effect === 'dash') {
    return {
      ready: together(scythes(-0.6, 1.2), { root: { turn: [-0.3, 0, side * 0.1], shift: [0, -0.4, -0.8] }, abdomen: { turn: [0.3, 0, 0] }, legs: { stretch: [1.25, 0.75, 1] }, head: { turn: [0.3, 0, 0] } }),
      strike: together(scythes(0.45, 0.1, 1.7), { root: { turn: [0.5, 0, 0], stretch: [0.85, 0.85, 1.4] }, head: { turn: [-0.4, 0, 0] }, legs: { turn: [0.5, 0, 0] } }),
    }
  }
  return {
    ready: together(petals(0.55, -0.3, 1.45), scythes(-0.8, 0.5), { root: { turn: [-0.25, 0, 0], shift: [0, -0.5, 0] }, legs: { stretch: [1.3, 0.7, 1.1] }, abdomen: { turn: [0.35, 0, 0] } }),
    strike: together(petals(-0.35, 0.2, 1.2), scythes(1.05, 0.5, 1.4), { root: { at: [mark.centre.x, 0, mark.centre.z] as Triple, turn: [0.2, 0, 0], stretch: [1.15, 0.8, 1.15] }, head: { turn: [0.25, 0, 0] } }),
  }
}

const quarters: Motion = {
  swing: 0.09,
  recover: 0.5,
  impact: { height: 2.6, width: 0.5, lean: 0.6 },
  keys: quartering,
}

const leap: Motion = {
  swing: 0.2,
  hop: 1.6,
  recover: 0.6,
  impact: { colour: '#ff80d0', height: 2, width: 1.1, lean: 1 },
  keys: pouncing,
}

const shears: Motion = {
  swing: 0.1,
  recover: 0.5,
  impact: { height: 2.4, width: 0.6, lean: 0.9 },
  keys: ({ note }) => {
    const gape = note % 2 ? 0.75 : 1.5
    return {
      ready: together(scythes(0.15, gape, 1.25), petals(0.3), { head: { turn: [-0.3, 0, 0] }, root: { turn: [-0.2, 0, 0], shift: [0, 0.4, -0.5] } }),
      strike: together(scythes(0.1, -0.5, 1.6), petals(-0.25, 0.4), { head: { turn: [0.35, 0, 0] }, root: { turn: [0.28, 0, 0], shift: [0, -0.2, 0.6] }, abdomen: { turn: [-0.2, 0, 0] } }),
    }
  },
}

const quartersAndLeap: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { height: 2.4, width: 0.8, lean: 0.7 },
  keys: (moment) => (moment.shapes.length > 1 ? quartering(moment) : pouncing(moment)),
}

const reap: Motion = {
  swing: 0.16,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#b4f02c', height: 2, width: 0.7, lean: 1.1 },
  keys: ({ note, isLast, side }) => {
    const cutting = isLast ? [-1, 1] : [note ? 1 : -1]
    const each = (side: number, turn: number, lift: number, reach: number): Keys => ({ [sided('scythe', side)]: { turn: [lift, side * turn, 0], stretch: [reach, reach, reach], glow: reach - 1 } })
    return {
      ready: together(scythes(-0.85, -0.45), ...cutting.map((way) => each(way, -0.6, -1.15, 1.3)), petals(0.3), { root: { turn: [-0.18, isLast ? 0 : cutting[0] * -0.5, side * 0.1], shift: [0, 0.5, 0] }, head: { turn: [0.2, 0, side * 0.2] } }),
      strike: together(scythes(-0.5, -0.5), ...cutting.map((way) => each(way, 1.3, 0.55, 1.9)), petals(-0.25), { root: { turn: [0.22, isLast ? 0 : cutting[0] * 0.65, 0], shift: [0, -0.5, 0], stretch: isLast ? [1.15, 0.85, 1.15] : [1, 1, 1] }, head: { turn: [0.1, 0, 0] }, legs: { stretch: [1.2, 0.85, 1.15] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    scytheLeft: { at: [-0.45, 3.5, 0.45] },
    scytheRight: { at: [0.45, 3.5, 0.45] },
    head: { at: [0, 4, 0.6] },
    petalsLeft: { at: [-0.3, 3, -0.4] },
    petalsRight: { at: [0.3, 3, -0.4] },
    abdomen: { at: [0, 2.2, -0.4] },
    legs: { at: [0, 2, -0.9] },
  },
  motions: { quarters, leap, shears, quartersAndLeap, reap },
  impact: { colour: '#ff80d0', glow: 1.3, height: 2.2, width: 0.7, lean: 0.7 },
  stride: (beat, isTurned) => ({
    legs: { turn: [0, wave(beat, 2) * 0.14, 0], shift: [0, Math.abs(wave(beat, 2)) * 0.2, 0] },
    head: { turn: [isTurned ? 0.2 : 0, wave(beat, 4) * 0.25, 0] },
    ...scythes(wave(beat, 2) * 0.2, 0),
  }),
  sway: (beat, isTurned) => ({
    root: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.12 : 0.05)] },
    abdomen: { turn: [wave(beat, 2) * 0.08, wave(beat, 4) * 0.12, 0] },
    ...petals(wave(beat, 2) * 0.1),
  }),
  turning: {
    stagger: (beat) => together(scythes(0.7, -0.5), petals(wave(beat, 0.5) * 0.35 - 0.1), { root: { turn: [0.25, wave(beat, 1) * 0.2, wave(beat, 0.5) * 0.1], shift: [0, -0.4, 0] }, head: { turn: [0.5, 0, 0] } }),
    snap: together(scythes(-1.1, 0.9, 1.3), { root: { turn: [-0.35, 0, 0], shift: [0, 1, 0] }, head: { turn: [-0.5, 0, 0] }, abdomen: { turn: [0.3, 0, 0] } }),
  },
  turned: { ...scythes(0.25, 0.25), head: { turn: [0.15, 0, 0], glow: 0.6 } },
  sheds: { petalsLeft: { throw: [-6, 5, -2], spin: [-2.2, 0.8, 0.3], rests: 0.25 }, petalsRight: { throw: [6, 5, -2], spin: [-2.2, -0.8, -0.3], rests: 0.25 } },
}
