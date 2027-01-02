import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const neckAt = (bend: number, reach = 0): Keys => ({ neck: { turn: [bend, 0, 0] }, head: { turn: [reach, 0, 0] } })
const legs = (lift: number, spread = 0): Keys => eachSide('legs', (side) => ({ turn: [0, 0, side * spread], shift: [0, lift, 0] }))

const trail: Motion = {
  swing: 0.08,
  impact: { height: 2, width: 0.9, lean: 0.4 },
  keys: ({ side }) => ({
    ready: together(neckAt(0.4, -0.4), legs(0, -0.08), { root: { turn: [0.3, side * 0.12, 0], shift: [0, 0.6, 0] }, bales: { shift: [0, 0.6, -0.3], glow: 0.5 } }),
    strike: together(neckAt(-0.3, 0.2), legs(0, 0.18), { root: { turn: [-0.14, side * -0.08, 0], stretch: [1.12, 0.84, 1.04] }, bales: { shift: [0, -0.9, -0.9], glow: 1.2 }, tower: { stretch: [1.06, 0.9, 1.06] } }),
  }),
}

const flanks: Motion = {
  swing: 0.1,
  impact: { height: 2.6, width: 0.6, lean: 0.9 },
  keys: ({ side, isTurned }) => ({
    ready: together(neckAt(0.25), { tower: { turn: [0, 0, side * 0.36], glow: 0.6 }, towerTop: { turn: [0, side * 0.5, side * 0.14] }, root: { turn: [0, 0, side * 0.1] } }, isTurned ? eachSide('legs', (way) => ({ turn: [0, 0, way * 0.5], shift: [0, 0.5, 0] })) : legs(0, -0.1)),
    strike: together(neckAt(-0.15), { tower: { turn: [0, 0, side * -0.38], glow: 0.6 }, towerTop: { turn: [0, side * -0.5, side * -0.16] }, root: { turn: [0, 0, side * -0.09], stretch: [1.12, 0.9, 1] } }, isTurned ? eachSide('legs', (way) => ({ turn: [0, 0, way * 1], shift: [way * 0.9, 0.2, 0], stretch: [1.35, 1, 1] })) : legs(0, 0.22)),
  }),
}

const unload: Motion = {
  swing: 0.12,
  impact: { height: 2.4, width: 0.8, lean: 0.5 },
  keys: ({ side, isLast }) => ({
    ready: together(neckAt(0.65, -0.5), legs(0.2, 0.2), { root: { turn: [0.34, side * 0.1, 0], shift: [0, -0.5, 0] }, tower: { turn: [0.12, 0, 0] }, bales: { shift: [0, 0.5, 0] } }),
    strike: together(neckAt(-0.5, 0.3), legs(-0.1, -0.05), { root: { turn: [-0.22, 0, 0], shift: [0, isLast ? 1 : 0.6, 0], stretch: [0.95, 1.12, 0.95] }, tower: { turn: [-0.14, 0, side * 0.12], glow: 1 }, bales: { shift: [0, -0.3, -1], glow: 1 } }),
  }),
}

const baggage: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#ffb21e', height: 2.4, width: 1, lean: 0.9 },
  keys: ({ shapes: [first, middle], side }) => {
    if (first.effect === 'dash') {
      return {
        ready: together(neckAt(0.75, -0.5), legs(0, 0.22), { root: { turn: [-0.2, 0, side * 0.08], shift: [0, 0, -0.6] }, bales: { stretch: [0, 0, 0] }, tower: { turn: [-0.14, 0, 0] } }),
        strike: together(neckAt(0.55, -0.7), eachSide('legs', (way) => ({ turn: [way * side * 0.4, 0, way * 0.1], shift: [0, 0.2, 0] })), { root: { turn: [0.16, 0, side * -0.08], stretch: [0.9, 0.92, 1.3] }, bales: { stretch: [0, 0, 0] }, tower: { turn: [0.24, 0, side * 0.1] } }),
      }
    }
    const spilled = (middle ?? first).centre
    const dropped: Triple = [spilled.x, 1, spilled.z]
    return {
      ready: together(neckAt(0.6, -0.3), legs(0, -0.12), { root: { turn: [0.46, 0, 0], shift: [0, 1, 0] }, bales: { shift: [0, 2.4, -0.4], turn: [-1.4, 0, 0], stretch: [1.5, 1.5, 1.5], glow: 0.9 }, tower: { turn: [0.14, 0, 0] } }),
      strike: together(neckAt(0.9, -0.6), legs(0, 0.15), { root: { turn: [-0.18, 0, 0], stretch: [1.08, 0.88, 1.08] }, bales: { at: dropped, turn: [-6.3, 0, 0], stretch: [2.6, 2.6, 2.6], glow: 1.3 } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    tower: { at: [0, 2.8, 0] },
    towerTop: { at: [0, 4.5, -0.2], on: 'tower' },
    neck: { at: [0, 2.7, 1.7] },
    head: { at: [0, 3.7, 2.7], on: 'neck' },
    legsLeft: { at: [-1.3, 2.5, 0] },
    legsRight: { at: [1.3, 2.5, 0] },
    bales: { at: [0, 3.1, -1.4] },
  },
  motions: { trail, flanks, unload, baggage },
  impact: { colour: '#ffd870', glow: 1.3, height: 2.2, width: 0.8, lean: 0.6 },
  stride: (beat) => ({
    legsLeft: { turn: [wave(beat, 2) * 0.16, 0, 0], shift: [0, Math.max(0, wave(beat, 2)) * 0.35, 0] },
    legsRight: { turn: [-wave(beat, 2) * 0.16, 0, 0], shift: [0, Math.max(0, -wave(beat, 2)) * 0.35, 0] },
    neck: { turn: [wave(beat, 1) * 0.1, 0, 0] },
  }),
  sway: (beat) => ({
    tower: { turn: [0, 0, wave(beat, 4) * 0.05] },
    head: { turn: [wave(beat, 2, 0.3) * 0.08, wave(beat, 8) * 0.18, 0] },
    bales: { shift: [0, Math.abs(wave(beat, 2)) * 0.14, 0] },
  }),
  turning: {
    stagger: (beat) => together(neckAt(0.7, -0.6), legs(0, 0.2), { root: { turn: [0.1, 0, wave(beat, 1) * 0.14], shift: [0, -0.4, 0] }, tower: { turn: [0, 0, wave(beat, 0.5) * 0.14] }, towerTop: { turn: [wave(beat, 0.5, 0.2) * 0.2, 0, wave(beat, 0.5) * 0.24], shift: [wave(beat, 0.25) * 0.2, 0, 0] } }),
    snap: together(neckAt(-0.8, -0.3), legs(0, -0.15), { root: { turn: [-0.5, 0, 0], shift: [0, 1, 0] }, tower: { turn: [-0.15, 0, 0], glow: 1.4 } }),
  },
  turned: { tower: { turn: [0, 0, 0.07] }, neck: { turn: [0.18, 0, 0] } },
  sheds: { towerTop: { throw: [7, 6, -2], spin: [1.2, 0.5, -2.6], rests: 1 } },
}
