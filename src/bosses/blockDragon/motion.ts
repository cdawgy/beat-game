import type { Triple } from '../../scene/creatures/parts'
import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Shape } from '../../world/strikeShapes'

const wingBlocks: { at: Triple; size: Triple }[] = [
  { at: [1.9, 3.8, -0.7], size: [1.2, 1.2, 0.5] },
  { at: [3, 4.7, -0.9], size: [1.2, 1.2, 0.45] },
  { at: [4.1, 5.4, -1.1], size: [1.2, 1.2, 0.4] },
  { at: [3.2, 3.55, -1], size: [1.2, 0.9, 0.35] },
]
const tailBlocks: { at: Triple; size: Triple }[] = [
  { at: [0, 2, -2.2], size: [1.5, 1.3, 1.2] },
  { at: [0.25, 1.6, -3.2], size: [1.1, 0.95, 1] },
  { at: [0.7, 1.35, -4], size: [0.8, 0.7, 0.8] },
  { at: [1.3, 1.25, -4.55], size: [0.55, 0.5, 0.55] },
]
const hanging = 2.2
const landed = 4.4
const thickness = 1.2

const wrapped = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))
const middleOf = ({ centre, heading, length }: Shape) => ({ x: centre.x + (heading.x * length) / 2, z: centre.z + (heading.z * length) / 2 })

const wings = (key: (side: 1 | -1) => [Triple, Triple?]): Keys => eachSide('wing', (side) => {
  const [turn, shift] = key(side)
  return shift ? { turn, shift } : { turn }
})

const thrown = (shapes: Shape[], source: number, yaw: number, tile: number, height: number, spin: number, glow: number): Keys =>
  Object.fromEntries(
    shapes.map((shape, index) => {
      const { x, z } = middleOf(shape)
      const isTail = source === 2
      const [name, { size }] = isTail ? [`tail${index}`, tailBlocks[index]] : [`block${source ? 'Right' : 'Left'}${index}`, wingBlocks[index]]
      const key = isTail
        ? { at: [x, height, z] as Triple, turn: [0, yaw + spin, 0] as Triple, stretch: [tile / size[0], thickness / size[1], tile / size[2]] as Triple, glow }
        : { at: [x, height, z] as Triple, turn: [Math.PI / 2, yaw + spin, 0] as Triple, stretch: [tile / size[0], tile / size[1], thickness / size[2]] as Triple, glow }
      return [name, key]
    }),
  )

const fourSquares: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.4, width: 1.1 },
  keys: ({ note, side, isTurned, shapes, attack: { aim } }) => {
    const source = isTurned ? 2 : note % 3
    const yaw = -wrapped(aim)
    const flung: Keys = source === 2
      ? { tail: { turn: [0.5, 0, 0], shift: [0, 1, 0] }, neck: { turn: [-0.25, 0, side * 0.2], shift: [0, 0.4, 0] } }
      : { [`wing${source ? 'Right' : 'Left'}`]: { turn: [0, 0, (source ? 1 : -1) * 0.35], glow: 0.8 } }
    return {
      ready: together(flung, thrown(shapes, source, yaw, hanging, 4.5, 0.8, 0.5), { head: { turn: [-0.25, 0, 0] }, jaw: { turn: [0.35, 0, 0] } }),
      strike: together(flung, thrown(shapes, source, yaw, landed, 0.6, 0, 1), { root: { stretch: [1.06, 0.9, 1.06] }, neck: { turn: [0.25, 0, 0] }, head: { turn: [0.3, 0, 0] } }),
    }
  },
}

const oneFree: Motion = {
  swing: 0.12,
  impact: { height: 3, width: 1, lean: 0.4 },
  keys: ({ side }) => ({
    ready: together(wings((way) => [[0, 0, way * 0.4]]), { root: { turn: [-0.45, side * 0.12, 0], shift: [0, 1.3, -0.5] }, legs: { turn: [-0.6, 0, 0], shift: [0, 0.4, 0.5] }, neck: { turn: [-0.2, 0, 0] }, jaw: { turn: [0.35, 0, 0] } }),
    strike: together(wings((way) => [[0, 0, way * -0.3]]), { root: { turn: [0.14, side * -0.12, 0], shift: [0, -0.1, 0.6], stretch: [1.1, 0.88, 1.05] }, legs: { turn: [0.1, 0, 0], stretch: [1.25, 0.9, 1.15] }, neck: { turn: [0.25, 0, 0] }, head: { turn: [0.15, 0, 0] } }),
  }),
}

const walkingBlocks: Motion = {
  swing: 0.1,
  impact: { height: 2.4, width: 1 },
  keys: ({ side }) => ({
    ready: { neck: { turn: [-0.25, 0, 0], shift: [0, 1.5, -0.2], stretch: [1, 1.25, 1] }, head: { turn: [-0.3, side * 0.2, 0] }, jaw: { turn: [0.5, 0, 0] }, tail: { turn: [0, side * 0.5, 0] }, root: { turn: [-0.08, 0, 0] } },
    strike: { neck: { turn: [0.75, 0, 0], shift: [0, -0.3, 0.5] }, head: { turn: [0.45, 0, 0], shift: [0, -0.4, 0.4], glow: 0.8 }, jaw: { turn: [-0.1, 0, 0] }, tail: { turn: [0, side * -0.5, 0] }, root: { turn: [0.16, 0, 0], shift: [0, 0, 0.5] } },
  }),
}

const chequers: Motion = {
  swing: 0.14,
  recover: 0.6,
  impact: { colour: '#c8a0ff', height: 3, width: 1.2, lean: 0.5 },
  keys: ({ isLast }) => ({
    ready: together(wings((way) => [[-1.35, 0, way * 0.25], [way * 0.6, 1.2, 0]]), { root: { shift: [0, isLast ? 1.6 : 1, 0], turn: [-0.1, 0, 0] }, neck: { turn: [-0.2, 0, 0] }, head: { turn: [-0.15, 0, 0] } }),
    strike: together(wings((way) => [[-1.35, 0, way * -0.75], [way * 0.3, -0.6, 0]]), { root: { shift: [0, -0.25, 0], stretch: isLast ? [1.18, 0.78, 1.15] : [1.08, 0.9, 1.06] }, neck: { turn: [0.3, 0, 0] }, head: { turn: [0.2, 0, 0] } }),
  }),
}

const blockNames = ['Left', 'Right'].flatMap((side) => wingBlocks.map((_, index) => `block${side}${index}`))
const blockJoints = Object.fromEntries(['Left', 'Right'].flatMap((side) => wingBlocks.map(({ at: [x, y, z] }, index) => [`block${side}${index}`, { at: [side === 'Left' ? -x : x, y, z] as Triple, on: `wing${side}` }])))

export const rig: Rig = {
  joints: {
    neck: { at: [0, 3, 1] },
    head: { at: [0, 5, 2], on: 'neck' },
    jaw: { at: [0, 4.75, 3], on: 'head' },
    wingLeft: { at: [-1.3, 3.6, -0.7] },
    wingRight: { at: [1.3, 3.6, -0.7] },
    ...blockJoints,
    tail: { at: [0, 2, -1.7] },
    ...Object.fromEntries(tailBlocks.map(({ at }, index) => [`tail${index}`, { at, on: 'tail' }])),
    legs: { at: [0, 1.9, 0.9] },
  },
  motions: { oneFree, walkingBlocks, fourSquares, chequers },
  impact: { colour: '#6ae8ff', glow: 1.5, height: 2.6, width: 1 },
  stride: (beat) => ({ legs: { turn: [wave(beat, 2) * 0.2, 0, 0] }, tail: { turn: [0, wave(beat, 2) * 0.2, 0] } }),
  sway: (beat, isTurned) => together(wings((way) => [[0, 0, way * wave(beat, 4) * 0.1]]), {
    neck: { turn: [wave(beat, 4) * 0.05, 0, 0] },
    head: { turn: [0, wave(beat, 8) * 0.15, 0] },
    jaw: { turn: [isTurned ? 0.2 + wave(beat, 1) * 0.15 : 0, 0, 0] },
    tail: { turn: [0, wave(beat, 4) * 0.2, 0] },
  }),
  turning: {
    stagger: (beat) => together(wings((way) => [[0, wave(beat, 0.5) * 0.3, way * (0.3 + wave(beat, 0.25) * 0.25)]]), { root: { turn: [0, 0, wave(beat, 1) * 0.12] }, neck: { turn: [0.35, wave(beat, 1) * 0.3, 0] }, head: { turn: [0.3, wave(beat, 0.5) * 0.4, 0], glow: 1 }, jaw: { turn: [0.5, 0, 0] } }),
    snap: together(wings((way) => [[0, 0, way * 0.7], [way * 0.9, 0.9, 0]]), { root: { stretch: [1.1, 1.15, 1.1] }, neck: { turn: [-0.5, 0, 0] }, head: { turn: [-0.5, 0, 0] }, jaw: { turn: [0.8, 0, 0] } }),
  },
  turned: { head: { glow: 0.45 }, neck: { stretch: [1, 1.1, 1] } },
  sheds: Object.fromEntries(['wingLeft', 'wingRight', ...blockNames].map((name, index) => {
    const way = name.includes('Left') ? -1 : 1
    return [name, { throw: [way * (3 + (index % 4) * 1.6), 5 + (index % 3) * 2, -2 + (index % 5)] as Triple, spin: [1 + (index % 3), index % 2, way * (2 + (index % 4))] as Triple, rests: 0.35 }]
  })),
}
