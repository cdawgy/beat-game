import { eachSide, together, wave, type Key, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { onward } from '../../world/strikeShapes'
import { rayAngle } from './rules'

const legs = (front: Key, back: Key): Keys => together(eachSide('legFront', () => front), eachSide('legBack', () => back))
const outward = (distance: number): Keys => ({
  head: { shift: [0, distance * 0.4, distance] },
  tail: { shift: [0, distance * 0.4, -distance] },
  chest: { shift: [0, distance * 0.6, distance * 0.4] },
  haunch: { shift: [0, distance * 0.6, -distance * 0.4] },
  ...eachSide('legFront', (side) => ({ shift: [side * distance, 0, distance * 0.4] })),
  ...eachSide('legBack', (side) => ({ shift: [side * distance, 0, -distance * 0.4] })),
})

const pounce: Motion = {
  swing: 0.16,
  hop: 1.5,
  impact: { height: 2, width: 1.2, lean: 0.9 },
  keys: ({ shapes: [blow], side, isFirst }) =>
    blow.effect === 'leap'
      ? {
          ready: together(legs({ turn: [-0.5, 0, 0] }, { turn: [0.6, 0, 0] }), { root: { turn: [0.22, 0, 0], shift: [0, -0.5, -0.8] }, haunch: { shift: [0, 0.9, 0], turn: [0.25, side * 0.3, 0] }, head: { turn: [-0.2, 0, 0], shift: [0, -0.6, 0] }, tail: { turn: [0.6, side * 0.6, 0] } }),
          strike: together(legs({ turn: [-1.3, 0, 0], shift: [0, 0.2, 0.7] }, { turn: [0.9, 0, 0] }), { root: { turn: [0.08, 0, 0], at: [blow.centre.x, 0, blow.centre.z], stretch: [1.05, 0.9, 1.12] }, head: { turn: [0.25, 0, 0], shift: [0, -0.3, 0.3] }, tail: { turn: [-0.5, 0, 0] } }),
        }
      : {
          ready: together(legs({ turn: [-1.2, 0, 0] }, { turn: [0.3, 0, 0] }), { root: { turn: [isFirst ? -0.5 : -0.6, 0, side * 0.12], shift: [0, 1, 0] }, head: { turn: [-0.4, 0, 0] }, tail: { turn: [0.7, side * -0.6, 0] }, cracks: { glow: 0.5 } }),
          strike: together(legs({ turn: [0, 0, 0], shift: [0, 0, 0.5] }, { turn: [-0.15, 0, 0] }), { root: { turn: [0.2, 0, 0], shift: [0, -0.7, 0], stretch: [1.25, 0.75, 1.2] }, head: { turn: [0.3, 0, 0] }, cracks: { glow: 0.9 } }),
        },
}

const claws: Motion = {
  swing: 0.1,
  impact: { colour: '#c6ff4a', glow: 1.5, height: 2.6, width: 0.6, lean: 0.9 },
  keys: ({ side }) => {
    const raised = side > 0 ? 'legFrontRight' : 'legFrontLeft'
    return {
      ready: { [raised]: { turn: [-2.1, 0, side * 0.5], shift: [side * 0.6, 1.4, 0.4], stretch: [1.25, 1.25, 1.25] }, root: { turn: [-0.22, side * 0.5, side * -0.2], shift: [0, 0.5, -0.5] }, head: { turn: [0.15, side * -0.4, 0] }, chest: { turn: [0, side * 0.2, 0] }, tail: { turn: [0.4, side * -0.5, 0] } },
      strike: { [raised]: { turn: [-0.5, side * -0.7, side * -0.5], shift: [side * -1.1, 0.1, 1.5], stretch: [1.35, 1.1, 1.35], glow: 0.8 }, root: { turn: [0.22, side * -0.5, side * 0.2], shift: [0, -0.3, 0.7] }, head: { turn: [0.2, side * 0.4, 0] }, tail: { turn: [-0.2, side * 0.6, 0] } },
    }
  },
}

const shatter: Motion = {
  swing: 0.12,
  recover: 0.6,
  hop: 0.8,
  faces: 'start',
  impact: { height: 2.4, width: 0.9 },
  keys: ({ note, isLast, isTurned, shapes: [blow], attack: { aim, target, notes } }) => {
    const opens = !notes[0] || blow.effect === 'leap'
    if (opens)
      return {
        ready: together(legs({ turn: [-0.9, 0, 0] }, { turn: [0.9, 0, 0] }), { root: { stretch: [1.15, 0.65, 1.1], shift: [0, -0.2, 0] }, head: { shift: [0, -0.9, 0] }, cracks: { glow: 1, stretch: [1.08, 1.08, 1.04] } }),
        strike: together(legs({ turn: [-0.7, 0, 0] }, { turn: [0.7, 0, 0] }), { root: { at: [blow.centre.x, 0, blow.centre.z], stretch: [1.2, 0.7, 1.2] }, cracks: { glow: 1.4 } }),
      }
    const home = blow.effect === 'slam' && blow.width > 3
    const fifth = isTurned ? 'legBackRight' : 'tail'
    const pieces: [string, number, number][] = [['head', 0, 0], ['chest', 1, 0], [fifth, 2, fifth === 'tail' ? Math.PI : 0], ['haunch', 3, 0], ['legFrontLeft', 4, 0]]
    const posted = (distance: number, height: number, spin: number): Keys =>
      Object.fromEntries(
        pieces.map(([name, ray, back]) => {
          const { x, z } = onward(notes[0].shapes[0]?.centre ?? target, rayAngle(aim, ray), distance)
          const at: Triple = [x, name.startsWith('leg') ? height + 1.6 : height, z]
          return [name, { at, turn: [0, (ray * Math.PI * 2) / 5 + back + spin, 0], stretch: [1.35, 1.35, 1.35], glow: 0.6 } satisfies Key]
        }),
      )
    const core: Keys = { cracks: { glow: 1, stretch: [0.85, 0.85, 0.75] }, root: { stretch: [0.9, 1.1, 0.9], shift: [0, 0.6, 0] } }
    if (home || isLast)
      return {
        ready: together(posted(9, 2.6, 0), core),
        strike: together(legs({ turn: [-0.8, 0, 0], shift: [0, 0, 0] }, { turn: [0.8, 0, 0] }), { root: { stretch: [1.3, 0.65, 1.3] }, cracks: { glow: 1.4 }, head: { shift: [0, -0.4, 0.3] } }),
      }
    const far = blow.shape === 'circle'
    return {
      ready: together(core, note > 1 ? posted(far ? 8 : 12, 3, -0.3) : outward(1.4), { cracks: { glow: 1 } }),
      strike: together(core, posted(far ? 12 : 8, far ? 1.2 : 2.2, far ? 0.5 : 0)),
    }
  },
}

const nightGlass: Motion = {
  swing: 0.1,
  faces: 'nothing',
  impact: { colour: '#ece8ff', glow: 1.7, height: 3.4, width: 0.5 },
  keys: ({ side }) => ({
    ready: together(legs({ turn: [-0.4, 0, 0] }, { turn: [0.4, 0, 0] }), { root: { turn: [0, side * -0.4, 0], shift: [0, 0.4, 0], stretch: [0.88, 1.12, 0.88] }, chest: { turn: [-0.35, 0, 0], shift: [0, 0.6, 0] }, haunch: { turn: [0.35, 0, 0], shift: [0, 0.6, 0] }, head: { turn: [0.35, 0, 0] }, cracks: { glow: 1 } }),
    strike: together(outward(1.6), { root: { turn: [0, side * 0.4, 0] }, cracks: { glow: 1.4, stretch: [1.25, 1.25, 1.1] } }),
  }),
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 4.55, 3.4] },
    tail: { at: [0, 3.2, -3.5] },
    chest: { at: [0, 3.05, 1.2] },
    haunch: { at: [0, 2.95, -2.35] },
    cracks: { at: [0, 3, -0.4] },
    legFrontLeft: { at: [-1.6, 3, 2.1] },
    legFrontRight: { at: [1.6, 3, 2.1] },
    legBackLeft: { at: [-1.6, 3, -2.4] },
    legBackRight: { at: [1.6, 3, -2.4] },
  },
  motions: { pounce, claws, shatter, nightGlass },
  impact: { colour: '#ffc84a', glow: 1.6, height: 2.4, width: 0.9 },
  stride: (beat) => ({
    legFrontLeft: { turn: [wave(beat, 2) * 0.4, 0, 0] },
    legBackRight: { turn: [wave(beat, 2) * 0.4, 0, 0] },
    legFrontRight: { turn: [-wave(beat, 2) * 0.4, 0, 0] },
    legBackLeft: { turn: [-wave(beat, 2) * 0.4, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    tail: { turn: [wave(beat, 4) * 0.12, wave(beat, 2) * 0.3, 0] },
    head: { turn: [0, wave(beat, 8) * 0.2, 0] },
    cracks: { glow: isTurned ? 0.35 + wave(beat, 1) * 0.35 : 0 },
  }),
  turning: {
    stagger: (beat) => together(legs({ turn: [-0.5, 0, 0] }, { turn: [0.5, 0, 0] }), { root: { turn: [0, 0, wave(beat, 0.5) * 0.14], stretch: [1.05, 0.88, 1.05] }, tail: { turn: [0.9, wave(beat, 0.5) * 0.9, 0], glow: 2 }, head: { turn: [0.4, wave(beat, 1) * 0.3, 0] }, cracks: { glow: 1.5 } }),
    snap: together(outward(1.2), { root: { turn: [-0.3, 0, 0], shift: [0, 0.8, 0] }, head: { turn: [-0.5, 0, 0] }, cracks: { glow: 1.6 } }),
  },
  turned: { head: { glow: 0.3 } },
  sheds: { tail: { throw: [0, 7, -6], spin: [4, 1, 2] } },
}
