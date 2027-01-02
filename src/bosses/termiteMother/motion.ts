import { eachSide, gone, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const head = (nod: number, turn = 0, glow = 0): Keys => ({ head: { turn: [nod, turn, 0], glow } })
const jaws = (open: number, glow = 0): Keys => eachSide('jaw', (side) => ({ turn: [0, side * open, 0], stretch: [1 + Math.max(0, open) * 0.3, 1, 1 + Math.max(0, open) * 0.3], glow }))
const arms = (lift: number, swing = 0, out = 0, size = 1): Keys => eachSide('arm', (side) => ({ turn: [-lift, swing, side * out], stretch: [size, size, size] }))
const wings = (lift: number): Keys => eachSide('wing', (side) => ({ turn: [0, 0, side * lift] }))
const abdomen = (width: number, height = width, glow = 0): Keys => ({ abdomen: { stretch: [width, height, 1 + (width - 1) * 0.5], glow } })
const bearers = (height: number, width = 1): Keys => ({ bearers: { stretch: [width, height, 1] } })
const wrapped = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))

const march: Motion = {
  swing: 0.08,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#f0c078', glow: 1.3, height: 2, width: 0.8, lean: 0.6 },
  keys: ({ note, isLast, shapes: [{ heading }], attack: { aim } }) => {
    const way = wrapped(Math.atan2(heading.x, heading.z) - aim)
    const swing = Math.max(-1.6, Math.min(1.6, way))
    return {
      ready: together(head(-0.5), arms(1.1, swing, 0.35, 1.4), jaws(0.3), wings(0.5), abdomen(1, 1.12), { root: { turn: [-0.08, swing * 0.35, 0], shift: [0, isLast ? 0.9 : 0.3, 0] } }),
      strike: together(head(0.35, swing * 0.5), arms(-0.35, swing, 0.1, 1.6), wings(-0.15), abdomen(1.25, 0.84, 0.2), bearers(0.85, 1.1), { root: { turn: [0.08, swing * 0.35, note % 2 ? -0.05 : 0.05], shift: [0, -0.35, 0] } }),
    }
  },
}

const brokenKick: Motion = {
  swing: 0.1,
  impact: { height: 2.2, width: 1 },
  keys: ({ side }) => ({
    ready: together(bearers(0.6, 1.25), head(-0.3), jaws(0.6), arms(0.5), { root: { shift: [0, -0.5, 0], turn: [0.08, 0, side * 0.1] } }),
    strike: together(bearers(1.25, 0.95), head(0.15), jaws(-0.55, 0.8), arms(-0.4), { root: { shift: [0, 0.8, 0], turn: [-0.2, 0, -side * 0.12] }, litter: { turn: [-0.12, 0, side * 0.08] } }),
  }),
}

const tunnels: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { height: 1.8, width: 0.6, lean: 1.2 },
  keys: ({ side }) => ({
    ready: together(head(0.9, side * 0.35), jaws(-0.2), arms(-0.2, 0, 0.5), wings(-0.2), { root: { turn: [0.2, side * 0.25, 0], shift: [0, -0.5, 0] } }),
    strike: together(head(0.55, -side * 0.35, 0.8), jaws(1, 1), arms(-0.5, 0, 0.9, 1.3), wings(0.7), { root: { turn: [0.28, -side * 0.25, 0], shift: [0, -0.7, 0.8] } }),
  }),
}

const broodMotion: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'nothing',
  impact: { colour: '#c0a0ff', glow: 1.4, height: 2.6, width: 1.2 },
  keys: ({ isLast }) => ({
    ready: together(abdomen(isLast ? 1.4 : 1.2, isLast ? 1.4 : 1.2, isLast ? 0.4 : 0.15), head(-0.35), arms(1.2, 0, 0.6), wings(0.8), { root: { shift: [0, isLast ? 0.9 : 0.3, 0] } }),
    strike: together(abdomen(isLast ? 1.5 : 1.15, isLast ? 0.55 : 0.8, 0.35), head(0.4), jaws(0.6), arms(-0.5, 0, 0.9), wings(-0.4), { root: { stretch: isLast ? [1.12, 0.86, 1.12] : [1, 1, 1], shift: [0, -0.3, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 5.2, 2.2] },
    jawLeft: { at: [-0.45, 5.45, 3], on: 'head' },
    jawRight: { at: [0.45, 5.45, 3], on: 'head' },
    armLeft: { at: [-0.7, 4.5, 1.9] },
    armRight: { at: [0.7, 4.5, 1.9] },
    wingLeft: { at: [-0.8, 4.5, 0.9] },
    wingRight: { at: [0.8, 4.5, 0.9] },
    abdomen: { at: [0, 2.6, -2] },
    litter: { at: [0, 2.3, -1.3] },
    bearers: { at: [0, 0, -1.2] },
  },
  motions: { march, brokenKick, tunnels, brood: broodMotion },
  impact: { colour: '#c0a0ff', glow: 1.3, height: 2, width: 1 },
  stride: (beat) => ({
    bearers: { shift: [0, Math.abs(wave(beat, 1)) * 0.25, wave(beat, 2) * 0.2] },
    litter: { turn: [0, 0, wave(beat, 2) * 0.04] },
    abdomen: { turn: [0, wave(beat, 2) * 0.05, 0] },
  }),
  sway: (beat, isTurned) => ({
    head: { turn: [0, wave(beat, 4) * 0.14, 0] },
    jawLeft: { turn: [0, -Math.max(0, wave(beat, 1)) * 0.2, 0] },
    jawRight: { turn: [0, Math.max(0, wave(beat, 1)) * 0.2, 0] },
    abdomen: { stretch: [1 + wave(beat, 2) * (isTurned ? 0.08 : 0.04), 1 - wave(beat, 2) * (isTurned ? 0.08 : 0.04), 1] },
  }),
  turning: {
    stagger: (beat) => together(head(-0.4, wave(beat, 0.5) * 0.4), jaws(0.8), arms(1.3 + wave(beat, 0.5) * 0.4, 0, 0.7), wings(0.6 + wave(beat, 0.25) * 0.3), bearers(1, 1.15 + wave(beat, 0.5) * 0.15), { litter: { turn: [wave(beat, 0.5) * 0.08, 0, wave(beat, 0.5) * 0.14] }, root: { turn: [0, 0, wave(beat, 0.5) * 0.12] } }),
    snap: together(head(-0.7), jaws(1, 1), arms(1.5, 0, 0.9, 1.3), wings(1), abdomen(1.3, 1.1, 0.3), { root: { turn: [-0.15, 0, 0], shift: [0, -0.8, 0] } }),
  },
  turned: { root: { shift: [0, -1.9, 0] }, bearers: gone, armLeft: { turn: [0.2, 0, -0.25] }, armRight: { turn: [0.2, 0, 0.25] } },
  sheds: { litter: { throw: [0, 7, -9], spin: [-1.6, 0.4, 0.6] } },
}
