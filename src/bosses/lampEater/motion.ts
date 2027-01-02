import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import type { Point } from '../../world/maths'

const legSides = (key: (side: 1 | -1) => Triple): Keys => eachSide('legFront', (side) => ({ turn: key(side) }))
const jaws = (gape: number, drop = gape * -0.35): Keys => ({ jawUpper: { turn: [-gape, 0, 0] }, jawLower: { turn: [drop, 0, 0] } })
const swollen = (size: number, glow: number): Keys => ({ belly: { stretch: [size, size, size], glow } })

const stalkStretch: Triple = [1, 1.3, 3.5]
const stalkOut = (lamp: Point, glow: number): Keys => ({
  stalk: { turn: [0.9, 0, 0], stretch: stalkStretch },
  lamp: { at: [lamp.x, 0.4, lamp.z], stretch: [2.4, 2.4 / stalkStretch[1], 2.4 / stalkStretch[2]], glow },
})
const tongue = (reach: number, glow: number): Keys => ({ belly: { shift: [0, -1.5, reach / 2], turn: [0.25, 0, 0], stretch: [0.35, 0.28, reach * 0.55], glow: glow * 0.15 - 0.3 } })

const stamp: Motion = {
  swing: 0.1,
  impact: { colour: '#c8a870', glow: 0.9, height: 1.6, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(jaws(0.25), legSides((way) => (way === side ? [-1.1, 0, way * 0.5] : [0, 0, 0])), { root: { turn: [-0.25, 0, side * 0.16], shift: [0, 0.8, 0] }, stalk: { turn: [-0.5, 0, 0] } }),
    strike: together(jaws(0), legSides((way) => (way === side ? [0.25, 0, way * -0.15] : [0, 0, 0])), { root: { turn: [0.18, 0, side * -0.08], stretch: [1.18, 0.78, 1.18] }, stalk: { turn: [0.6, 0, 0] } }),
  }),
}

const spit: Motion = {
  swing: 0.1,
  keys: ({ side }) => ({
    ready: together(jaws(-0.08), swollen(1.6, 1.4), { root: { turn: [0.15, side * 0.2, 0], stretch: [1.15, 0.92, 1.15] } }),
    strike: together(jaws(1.15, 0.5), swollen(0.7, 0.3), { root: { turn: [-0.35, side * -0.2, 0], shift: [0, 0.5, -0.8] }, stalk: { turn: [-0.9, 0, 0] } }),
  }),
}

const gulp: Motion = {
  swing: 0.12,
  keys: ({ side }) => ({
    ready: together(jaws(0.9), legSides((way) => [-0.9, 0, way * 0.4]), { root: { turn: [-0.55, side * 0.15, 0], shift: [0, 1.4, -0.4] } }),
    strike: together(jaws(0, 0), legSides((way) => [0, 0, way * 0.3]), { legs: { turn: [0.2, 0, 0] }, root: { turn: [0.15, 0, 0], stretch: [1.35, 0.55, 1.35] } }),
  }),
}

const lure: Motion = {
  swing: 0.2,
  hop: 2,
  recover: 0.8,
  faces: 'start',
  impact: { colour: '#ffd060', glow: 1.6, height: 3, width: 0.8 },
  keys: ({ note, isTurned, shapes: [mark], attack: { target } }) => {
    const lamp = note ? mark.centre : target
    const light = (glow: number, reach: number) => (isTurned ? tongue(reach, glow) : stalkOut(lamp, glow))
    if (!note)
      return {
        ready: together(light(0.8, 2), jaws(0.2), { root: { turn: [0.22, 0, 0], shift: [0, -0.3, -0.6] } }),
        strike: together(light(2.2, 7), jaws(0.1), { root: { turn: [0.1, 0, 0], shift: [0, -0.5, 0.4] } }),
      }
    return {
      ready: together(light(2, 6), jaws(1.25, 0.45), legSides((way) => [0.4, 0, way * 0.35]), { root: { turn: [-0.35, 0, 0], shift: [0, -0.5, -0.8], stretch: [1.15, 0.85, 1.1] } }),
      strike: together(light(1, 1), jaws(0.05, 0), legSides((way) => [-0.5, 0, way * 0.5]), { legs: { turn: [0.7, 0, 0] }, root: { turn: [0.42, 0, 0], shift: [0, -0.2, 0.3] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    jawUpper: { at: [0, 3.3, -1.2] },
    jawLower: { at: [0, 3.1, -1.2] },
    stalk: { at: [0, 4.9, -0.3], on: 'jawUpper' },
    lamp: { at: [0, 5.55, 1.45], on: 'stalk' },
    belly: { at: [0, 2.45, 0.75] },
    [sided('legFront', -1)]: { at: [-1.2, 2.3, 0.3] },
    [sided('legFront', 1)]: { at: [1.2, 2.3, 0.3] },
    legs: { at: [0, 2.2, -0.9] },
  },
  motions: { stamp, spit, gulp, lure },
  impact: { colour: '#ffc860', glow: 1.3, height: 2.2, width: 0.8 },
  stride: (beat) => together(legSides((way) => [wave(beat, 1) * 0.35 * way, 0, 0]), { legs: { turn: [wave(beat, 1) * -0.15, 0, 0] }, root: { turn: [0, 0, wave(beat, 2) * 0.06] } }),
  sway: (beat) => ({
    stalk: { turn: [wave(beat, 4) * 0.12, wave(beat, 2) * 0.2, 0] },
    lamp: { glow: 0.2 + wave(beat, 2) * 0.2 },
    jawUpper: { turn: [-0.06 + wave(beat, 2) * 0.05, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(jaws(0.5 + wave(beat, 0.5) * 0.2), swollen(1 + wave(beat, 0.5) * 0.25, 1.5), { root: { turn: [0, 0, wave(beat, 0.5) * 0.12] }, stalk: { turn: [wave(beat, 1) * 0.5, wave(beat, 0.5) * 0.9, 0], stretch: [1, 1.4, 1.4] } }),
    snap: together(jaws(1.2, 0.5), swollen(1.9, 1.2), { root: { turn: [-0.35, 0, 0], shift: [0, 1, 0] } }),
  },
  turned: { belly: { stretch: [1.25, 1.2, 1.3], glow: 0.5 }, stalk: { turn: [0.55, 0, 0] } },
  sheds: { lamp: { throw: [3.5, 8, 4], spin: [2, 1, 2.5], rests: 0.4 } },
}
