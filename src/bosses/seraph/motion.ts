import { eachSide, together, wave, type Key, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import type { Point } from '../../world/maths'
import { onward } from '../../world/strikeShapes'

const eyeCount = 5
const starReach = 17
const centreHeight = 5.6

const eyes = (key: (index: number) => Key): Keys => Object.fromEntries(Array.from({ length: eyeCount }, (_, index) => [`eye${index}`, key(index)]))
const wings = (lift: number, sweep = 0): Keys => eachSide('wings', (side) => ({ turn: [0, side * sweep, side * lift] }))

const wheel: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'nothing',
  impact: { height: 3.2, width: 0.5, lean: 0.1 },
  keys: ({ note, isTurned }) => {
    const way = isTurned ? -1 : 1
    return {
      ready: together(wings(0.5, 0.3), { root: { shift: [0, 0.8, 0] }, outer: { turn: [-0.25, 0, 0] }, rim: { turn: [0, way * (note * 0.26 - 0.5), 0] }, middle: { turn: [-0.8, way * -0.4, 0.5] }, inner: { turn: [-1, 0, 0] } }),
      strike: together(wings(-0.25, -0.1), { root: { shift: [0, -1.2, 0], stretch: [1.1, 0.9, 1.1] }, outer: { turn: [-0.25, 0, 0], glow: 0.8 }, rim: { turn: [0, way * (note * 0.26 + 0.5), 0] }, middle: { turn: [-0.8, way * 0.6, 0.5] }, inner: { turn: [-1, 0, 0], glow: 1 } }),
    }
  },
}

const star: Motion = {
  swing: 0.12,
  recover: 0.7,
  faces: 'start',
  impact: { height: 5, width: 0.6, lean: 0.08 },
  keys: ({ note, isLast, shapes, attack: { aim, notes } }) => {
    const first = notes[0].shapes[0]
    const centre: Point = onward(first.centre, aim, starReach)
    const posted = (height: number, isLit: (point: number) => boolean) =>
      eyes((index) => {
        const { x, z } = onward(centre, aim + Math.PI + (index * Math.PI * 2) / eyeCount, starReach)
        const at: Triple = [x, height, z]
        return { at, turn: [0, aim + (index * Math.PI * 2) / eyeCount, 0], stretch: [1.7, 1.7, 1.7], glow: isLit(index) ? 2.2 : 0.2 }
      })
    const ends = [(note * 2) % eyeCount, (note * 2 + 2) % eyeCount]
    return {
      ready: together(posted(4.2, (point) => point === ends[0]), wings(0.7, 0.2), { root: { shift: [0, 1.6, 0] }, outer: { stretch: [0.85, 0.85, 0.85] } }),
      strike: together(posted(2, (point) => ends.includes(point)), wings(isLast ? -0.6 : 0.1), { root: { shift: [0, isLast ? -2 : 1, 0], stretch: isLast ? [1.25, 0.8, 1.25] : [1, 1, 1] }, outer: { stretch: shapes.length > 1 ? [1.5, 1.5, 1.5] : [0.95, 0.95, 0.95], glow: 0.9 }, inner: { stretch: isLast ? [1.5, 1.5, 1.5] : [1.1, 1.1, 1.1], glow: 1 } }),
    }
  },
}

const judgement: Motion = {
  swing: 0.08,
  impact: { height: 8, width: 0.7, lean: 0.03 },
  keys: ({ side }) => ({
    ready: together(wings(0.9), eyes(() => ({ stretch: [1.15, 1.15, 1.15] })), { root: { turn: [-0.3, 0, 0], shift: [0, 1.4, 0] }, outer: { turn: [-1, 0, 0] }, middle: { turn: [0.5, side * 0.8, 0] } }),
    strike: together(wings(-0.5), eyes(() => ({ stretch: [1.5, 1.5, 1.5], glow: 1.5 })), { root: { turn: [0.3, 0, 0], shift: [0, -0.4, 0] }, outer: { turn: [1, 0, 0] }, middle: { turn: [-0.5, side * -0.8, 0] } }),
  }),
}

const halo: Motion = {
  swing: 0.1,
  faces: 'nothing',
  keys: ({ side }) => ({
    ready: together(wings(0.3, 0.8), { root: { stretch: [0.9, 1.05, 0.9], shift: [0, 0.5, 0] }, inner: { stretch: [0.6, 0.6, 0.6] }, middle: { stretch: [0.7, 0.7, 0.7], turn: [0, side * -1, 0] }, outer: { stretch: [0.8, 0.8, 0.8], turn: [0, side * 0.8, 0] } }),
    strike: together(wings(0, -0.4), { inner: { stretch: [1.4, 1.4, 1.4], glow: 1 }, middle: { stretch: [1.35, 1.35, 1.35], turn: [0, side * 1, 0] }, outer: { stretch: [1.3, 1.3, 1.3], turn: [0, side * -0.8, 0], glow: 0.7 } }),
  }),
}

const onOuter = (index: number): Triple => {
  const angle = (index / eyeCount) * Math.PI * 2 - Math.PI / 2
  return [Math.cos(angle) * 4.8, centreHeight + Math.sin(angle) * 4.8 * Math.cos(-1.3), Math.sin(angle) * 4.8 * Math.sin(-1.3)]
}

export const rig: Rig = {
  joints: {
    rim: { at: [0, centreHeight, 0] },
    outer: { at: [0, centreHeight, 0], on: 'rim' },
    middle: { at: [0, centreHeight, 0] },
    inner: { at: [0, centreHeight, 0] },
    wingsLeft: { at: [-2.3, centreHeight, -1.4] },
    wingsRight: { at: [2.3, centreHeight, -1.4] },
    ...Object.fromEntries(Array.from({ length: eyeCount }, (_, index) => [`eye${index}`, { at: onOuter(index), on: 'outer' }])),
  },
  motions: { wheel, star, judgement, halo },
  impact: { colour: '#fff0a0', glow: 1.9, height: 3, width: 0.7, lean: 0.1 },
  sway: (beat, isTurned) => ({
    rim: { turn: [0, beat * 0.16, 0] },
    middle: { turn: [0, -beat * 0.35, 0] },
    inner: { turn: [0, beat * (isTurned ? 1.4 : 0.6), 0] },
    outer: { turn: [wave(beat, 8) * 0.14, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(wings(0.9, 0.5), { root: { turn: [0, 0, wave(beat, 0.5) * 0.08] }, middle: { stretch: [1.2 + wave(beat, 0.25) * 0.06, 1.2, 1.2], turn: [wave(beat, 1) * 0.5, 0, wave(beat, 0.5) * 0.3], glow: 1.5 }, inner: { stretch: [0.6, 0.6, 0.6] } }),
    snap: together(wings(-0.5, -0.3), { root: { shift: [0, 2, 0] }, outer: { stretch: [1.3, 1.3, 1.3], glow: 1 }, inner: { stretch: [1.7, 1.7, 1.7], glow: 2 } }),
  },
  turned: { inner: { glow: 0.9, stretch: [1.25, 1.25, 1.25] } },
  sheds: { middle: { throw: [6, 9, 5], spin: [2.5, 1, 2] } },
}
