import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { hookSide } from './rules'

const staff = (turn: Triple, shift: Triple = [0, 0, 0], length = 1, glow = 0): Keys => ({
  crook: { turn, shift, stretch: [1, length, 1] },
  hook: { stretch: [1, 1 / length, 1], glow },
})
const turnedOver = (keys: Keys): Keys => together(keys, { hook: { turn: [0, Math.PI, 0] } })
const arms = (lift: number, spread = 0, inward = 0): Keys => eachSide('arm', (side) => ({ turn: [lift, side * -inward, side * spread] }))
const flock = (rise: number, out = 1, glow = 0): Keys => ({ flock: { shift: [0, rise, 0], stretch: [out, 1, out], glow } })

const slowFan: Motion = {
  swing: 0.14,
  recover: 0.6,
  keys: ({ note, notes }) => {
    const off = (note - (notes - 1) / 2) * 0.42
    return {
      ready: together(staff([0.1, off - 0.5, 0], [-0.4, 0.5, 0], 1.15, 0.8), arms(-0.5, 0.3), { root: { turn: [-0.2, off - 0.35, -0.12] }, hood: { turn: [-0.15, 0, 0] } }),
      strike: together(staff([1.3, off, 0], [-1.5, -1, 1.6], 1.6, 1.5), arms(-1.1, 0.1), { root: { turn: [0.28, off, 0.08] }, hood: { turn: [0.2, 0, 0] } }),
    }
  },
}

const twoAndThree: Motion = {
  swing: 0.1,
  impact: { colour: '#b890ff', glow: 1.4, height: 2.4, width: 0.6 },
  keys: ({ note }) => {
    const wide = note % 2 ? 1 : 1.3
    return {
      ready: together(arms(-0.4, 1.35 * wide), staff([-0.15, 0, -0.35], [0.4, 0.8, 0], 1, 1), { root: { turn: [-0.22, 0, 0], shift: [0, 0.6, 0] }, hood: { turn: [-0.25, 0, 0] } }),
      strike: together(arms(-1.4, -0.1, 0.55), staff([1.35, 0, 0], [-2, -0.6, 1.4], 1.4, 1.5), { root: { turn: [0.3, 0, 0] }, hood: { turn: [0.2, 0, 0] } }),
    }
  },
}

const shades: Motion = {
  swing: 0.1,
  keys: ({ side }) => ({
    ready: together(flock(2.4, 0.8, 1), arms(-1.9, 0.7), staff([-0.2, 0, 0], [0, 1.2, 0], 1, 1.2), { root: { turn: [-0.18, side * 0.25, 0] } }),
    strike: together(flock(-0.9, 1.55, 2), arms(-0.2, 0.2), staff([0.35, 0, 0], [0, -0.5, 0], 1), { root: { turn: [0.25, side * -0.25, 0], stretch: [1.05, 0.9, 1.05] } }),
  }),
}

const crook: Motion = {
  swing: 0.13,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#d8c8ff', glow: 1.4, height: 2, width: 0.6 },
  keys: ({ note, isLast, isTurned, aside, attack: { roll } }) => {
    const side = hookSide(roll)
    const yaw = side * 0.34
    const level = (length: number, reach: number, lean = 1.4, glow = 0.6) => staff([lean, yaw, 0], [-1.8 + side * 0.5, -0.8, reach], length, glow)
    if (!note)
      return {
        ready: together(staff([1.57, side * 1.2, 0], [-1.6 + side, 0.6, 0], 1.3, 1), arms(-0.9, 0.5), { root: { turn: [-0.1, side * 0.6, 0] }, hood: { turn: [0, side * -0.4, 0] } }),
        strike: together(level(2.6, 5), arms(-1.35, 0, 0.3), { root: { turn: [0.25, yaw, 0], shift: [0, 0, 0.8] }, hood: { turn: [0.15, 0, 0] } }),
      }
    if (isTurned)
      return {
        ready: together(staff([1.5, 0, 0], [-1.9, -0.4, -0.6], 1.2, 0.6), arms(-0.6, 0.35), { root: { turn: [-0.2, aside + side * 0.2, 0], shift: [0, 0.3, -0.8] } }),
        strike: together(staff([1.52, 0, 0], [-2.1, -0.8, 5], 2.6, 1.2), arms(-1.45, 0, 0.4), { root: { turn: [0.35, aside, 0], shift: [0, -0.2, 1.2] } }),
      }
    if (!isLast)
      return {
        ready: together(level(2.6, 5, 0.8, 1), arms(-1.9, 0.2), { root: { turn: [-0.15, yaw, 0], shift: [0, 0.6, 0] } }),
        strike: together(turnedOver(level(2.8, 5.6, 1.5, 2)), arms(-1.1, 0, 0.3), { root: { turn: [0.3, side * -0.2, 0], shift: [0, -0.2, 0.9] } }),
      }
    return {
      ready: together(turnedOver(level(2.9, 6, 1.45, 2)), arms(-1.6, 0, 0.4), { root: { turn: [0.25, 0, 0], shift: [0, 0, 1] }, hood: { turn: [0.25, 0, 0] } }),
      strike: together(turnedOver(staff([0.9, 0, 0], [-2, 0.2, -1], 1.1, 1.5)), arms(0.35, 0.15, 0.6), { root: { turn: [-0.42, 0, 0], shift: [0, 0.2, -1.4], stretch: [1.1, 0.95, 1.1] }, hood: { turn: [-0.35, 0, 0] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    crook: { at: [2.1, 3.4, 0.5] },
    hook: { at: [2.1, 6.6, 0.5], on: 'crook' },
    armLeft: { at: [-0.6, 4.2, 0] },
    armRight: { at: [0.6, 4.2, 0] },
    hood: { at: [0, 4.6, 0] },
    flock: { at: [0, 1.3, 0] },
    robe: { at: [0, 4, 0] },
  },
  motions: { slowFan, twoAndThree, shades, crook },
  impact: { colour: '#a878ff', glow: 1.4, height: 2, width: 0.7 },
  sway: (beat) => ({
    flock: { turn: [0, beat * 0.25, 0], shift: [0, wave(beat, 4) * 0.2, 0] },
    hood: { turn: [wave(beat, 4) * 0.06, wave(beat, 8) * 0.18, 0] },
    robe: { turn: [wave(beat, 4, 1) * 0.04, 0, wave(beat, 2) * 0.03] },
    crook: { turn: [0, 0, wave(beat, 4) * 0.05] },
  }),
  turning: {
    stagger: (beat) => together(staff([0.3, 0, wave(beat, 0.5) * 0.25], [0, 0.3, 0.4], 1, 2), arms(-1.5, 0.3), flock(wave(beat, 1) * 0.6, 1.2), { root: { turn: [0.2, 0, wave(beat, 0.5) * 0.08] }, hood: { turn: [0.35, wave(beat, 0.5) * 0.4, 0] } }),
    snap: together(staff([0, 0, -0.7], [0.6, 1, 0], 1, 2), arms(-2.2, 1), flock(1.4, 1.7, 2), { root: { turn: [-0.3, 0, 0], shift: [0, 0.8, 0] }, hood: { turn: [-0.5, 0, 0] } }),
  },
  turned: { hood: { turn: [0.18, 0, 0] }, flock: { glow: 0.3 } },
  sheds: { hook: { throw: [5, 7, 3], spin: [2.5, 1.5, 3], rests: 0.3 } },
}
