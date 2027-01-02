import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { onward } from '../../world/strikeShapes'

const puffRing = [0, 1, 2, 3].map((puff): Triple => {
  const angle = (puff * Math.PI) / 2 + 0.5
  return [Math.sin(angle) * 2.3, 0.4 + (puff % 2) * 0.4, -0.6 + Math.cos(angle) * 2.4]
})

const puffs = (key: (puff: number) => Keys[string]): Keys => Object.fromEntries(puffRing.map((_, puff) => [`puff${puff}`, key(puff)]))
const legs = (front: number, back: number, splay = 0): Keys => ({
  ...eachSide('legFront', (side) => ({ turn: [front, 0, side * splay] })),
  ...eachSide('legBack', (side) => ({ turn: [back, 0, side * splay] })),
})
const tail = (back: number, sideways: number, tip = 0): Keys => ({ tail: { turn: [back, 0, sideways] }, tailTip: { turn: [0, 0, tip] } })
const head = (nod: number, turn = 0, forward = 0): Keys => ({ head: { turn: [nod, turn, 0], shift: [0, 0, forward] } })

const smokeTrail: Motion = {
  swing: 0.09,
  recover: 0.6,
  impact: { colour: '#98b8f0', glow: 1.4, height: 2.2, width: 1 },
  keys: ({ note, notes, isLast, shapes: [shape], attack }) => {
    const first = attack.notes[0].shapes[0]
    if (shape.effect === 'dash')
      return {
        ready: together(legs(-0.7, 0.8, 0.3), tail(-0.5, 0.5, 0.3), head(0.25), { root: { shift: [0, -0.7, -0.8], stretch: [1.15, 0.75, 0.95] } }),
        strike: together(legs(-1.2, 1.2), tail(-1.4, 0.6, 0.4), head(0, 0, 0.8), { root: { shift: [0, 0.3, 0], stretch: [0.7, 0.75, 1.75] } }),
      }
    const along = Math.atan2(first.heading.x, first.heading.z)
    const parts = Math.max(1, notes - 2)
    const onLane = (swollen: number, size: number) => puffs((puff) => {
      const share = (puff + 0.5) / puffRing.length
      const isSwollen = swollen >= 0 && Math.floor(share * parts) === swollen
      const { x, z } = onward(first.centre, along, share * first.length)
      return { at: [x, isSwollen ? 1.4 : 0.6, z], stretch: isSwollen ? [size, size, size] : [1, 1, 1], glow: isSwollen ? 1.1 : 0 }
    })
    return isLast
      ? {
          ready: together(onLane(-1, 1), legs(-0.4, 0.4), tail(0.2, -0.3), head(-0.3), { root: { shift: [0, 1.4, 0], stretch: [0.9, 1.15, 0.9] } }),
          strike: together(onLane(-1, 1), legs(-1.3, 1.3, -0.25), tail(0.3, 1.5, 1.2), head(0.5, 0.9, -0.6), { root: { turn: [0, 0.6, 0], shift: [0, -0.9, 0], stretch: [1.25, 0.7, 1.15] } }),
        }
      : {
          ready: together(onLane(note - 1, 1.5), tail(-0.2, 0.4), head(-0.15), { root: { turn: [-0.15, 0, 0] } }),
          strike: together(onLane(note - 1, 2.4), tail(0.3, -0.5, -0.6), head(0.3), { root: { turn: [0.15, 0, (note % 2 ? 1 : -1) * 0.12], stretch: [1.1, 0.9, 1] } }),
        }
  },
}

const nineLives: Motion = {
  swing: 0.14,
  hop: 2,
  impact: { colour: '#ffe890', height: 2.4, width: 0.7 },
  keys: ({ side }) => ({
    ready: together(legs(-0.6, 0.7, 0.35), tail(-0.3, 0.4 * side, 0.3), head(0.3), { root: { shift: [0, -0.8, 0], stretch: [1.2, 0.72, 1.1] } }),
    strike: together(legs(-1.25, 1.25, 0.7), tail(0.4, -0.7 * side, -0.6), head(-0.2), puffs(() => ({ stretch: [1.8, 1.8, 1.8] })), { root: { turn: [0.15, 0, side * 0.15], stretch: [1.1, 1, 1.15] } }),
  }),
}

const smokeRing: Motion = {
  swing: 0.12,
  impact: { colour: '#5a7ad0', height: 2, width: 0.9 },
  keys: ({ note, side }) => ({
    ready: together(legs(-0.2, -1.1, 0.2), tail(0.3, -0.5, -0.5), head(-0.75, side * 0.2, -0.5), puffs(() => ({ stretch: [2, 2, 2], shift: [0, 1.5, 0] })), { root: { turn: [-0.4, note * 0.5, 0], shift: [0, -0.3, 0] } }),
    strike: together(legs(0, -0.8, 0.1), tail(-0.2, 0.7, 0.7), head(0.5, side * -0.1, 1.4), puffs((puff) => ({ shift: [puffRing[puff][0] * 1.1, 0.2, puffRing[puff][2] * 1.1], stretch: [1.5, 1.5, 1.5], glow: 0.9 })), { root: { turn: [0.3, note * 0.5 + 0.25, 0], stretch: [1.08, 0.92, 1.08] } }),
  }),
}

const lash: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { colour: '#98b8f0', height: 2.6, width: 0.6, lean: 0.9 },
  keys: ({ side, aside }) => ({
    ready: together(tail(0.2, side * 1.1, side * 0.8), head(0.1, side * -0.3), legs(-0.2, 0.2, 0.3), { root: { turn: [0, aside - side * 0.9, side * 0.12], shift: [0, 0.4, 0] } }),
    strike: together({ tail: { turn: [-1.1, 0, side * -0.9], stretch: [1.35, 1.35, 1.5], glow: 1 }, tailTip: { turn: [0, 0, side * -0.9], stretch: [1.5, 1.5, 1.5] } }, head(-0.2, side * 0.3), legs(0.1, -0.1, 0.4), { root: { turn: [0.15, aside + side * 1.8, side * -0.15] } }),
  }),
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 4.6, 1.75] },
    tail: { at: [0, 2.8, -2.8] },
    tailTip: { at: [2.5, 6.5, -2.2], on: 'tail' },
    collar: { at: [0, 3.9, 1.9] },
    legFrontLeft: { at: [-1.35, 2.2, 0.7] },
    legFrontRight: { at: [1.35, 2.2, 0.7] },
    legBackLeft: { at: [-1.35, 2, -2] },
    legBackRight: { at: [1.35, 2, -2] },
    ...Object.fromEntries(puffRing.map((at, puff) => [`puff${puff}`, { at }])),
  },
  motions: { smokeTrail, nineLives, smokeRing, tail: lash },
  impact: { colour: '#98b8f0', glow: 1.3, height: 2, width: 0.7 },
  blinks: true,
  stride: (beat) => ({
    legFrontLeft: { turn: [wave(beat, 2) * 0.55, 0, 0] },
    legFrontRight: { turn: [wave(beat, 2, 0.3) * 0.55, 0, 0] },
    legBackLeft: { turn: [-wave(beat, 2) * 0.55, 0, 0] },
    legBackRight: { turn: [-wave(beat, 2, 0.3) * 0.55, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    tail: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.35 : 0.15)] },
    tailTip: { turn: [0, 0, wave(beat, 4, 1) * 0.35] },
    head: { turn: [0, 0, wave(beat, 8) * 0.08] },
    ...puffs((puff) => ({ shift: [0, wave(beat, 2, puff / 2) * 0.25, 0] })),
    root: { stretch: isTurned ? [1 + wave(beat, 2) * 0.05, 1 - wave(beat, 2) * 0.04, 1] : [1, 1, 1] },
  }),
  turning: {
    stagger: (beat) => together(legs(-0.3, 0.3, 0.35), tail(-0.5, wave(beat, 0.5) * 0.3, wave(beat, 0.5) * 0.5), head(0.4, wave(beat, 1) * 0.5), { collar: { stretch: [1.25, 1.25, 1.25], turn: [0, 0, wave(beat, 0.25) * 0.25], glow: 1.5 }, root: { turn: [0.1, 0, wave(beat, 0.5) * 0.08], shift: [0, -0.6, 0], stretch: [1.05, 0.85, 1] } }),
    snap: together(legs(-1, 1, 0.6), tail(0.3, -0.4, -0.5), head(-0.6), puffs(() => ({ stretch: [1.7, 1.7, 1.7], glow: 1 })), { root: { turn: [-0.3, 0, 0], shift: [0, 1.4, 0], stretch: [1.35, 1.35, 1.35], glow: 0.8 } }),
  },
  turned: { ...puffs(() => ({ stretch: [1.4, 1.4, 1.4], glow: 0.4 })), root: { stretch: [1.15, 1.15, 1.15], glow: 0.3 } },
  sheds: { collar: { throw: [-4, 5, 7], spin: [3, 1, 2], rests: 0.4 } },
}
