import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const nearStars = ['starNearRight', 'starNearLeft']
const farStars = ['starFarRight', 'starFarLeft']
const arms = (lift: number, forward = 0): Keys => eachSide('arm', (side) => ({ turn: [forward, 0, side * lift] }))
const points = (key: { glow?: number; stretch?: Triple }): Keys => ({ crown: key, pointsOdd: key })

const ownStars: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'nothing',
  impact: { colour: '#fff0b0', height: 5, width: 0.6, lean: 0.05 },
  keys: ({ shapes, side, note }) => {
    const placed = (height: number, grown: number, glow: number): Keys => Object.fromEntries((note % 2 ? farStars : nearStars).map((name, index) => {
      const { x, z } = shapes[index].centre
      return [name, { at: [x, height, z] as Triple, stretch: [grown, grown, grown] as Triple, turn: [0, height, 0] as Triple, glow }]
    }))
    return {
      ready: together(placed(4.5, 2.2, 0), arms(2.2, -0.3), { root: { shift: [0, 0.5, 0], turn: [-0.12, 0, 0] }, crown: { turn: [0, side * 0.5, 0] } }),
      strike: together(placed(0.8, 2.8, 0.3), arms(0.2, -0.9), { root: { shift: [0, -0.35, 0], turn: [0.16, 0, 0] }, crown: { turn: [0, side * -0.5, 0] }, heart: { glow: 0.2 } }),
    }
  },
}

const crownBeams: Motion = {
  swing: 0.1,
  keys: ({ note }) => ({
    ready: together(points({ glow: 0.2 }), arms(0.7), { crown: { shift: [0, -0.55, 0], turn: [0, note * 0.26 - 0.5, 0], glow: 0.2 }, root: { stretch: [1.04, 0.92, 1.04] } }),
    strike: together(points({ glow: 0.5 }), arms(1.3), { crown: { shift: [0, 0.6, 0], turn: [0, note * 0.26 + 0.2, 0], stretch: [1.15, 1.1, 1.15], glow: 0.5 }, heart: { stretch: [1.4, 1.4, 1.4], glow: 0.2 }, root: { stretch: [0.96, 1.08, 0.96] } }),
  }),
}

const fanAndSlam: Motion = {
  swing: 0.1,
  keys: ({ side }) => ({
    ready: { armRight: { turn: [-1.5, -0.7, 0.4], stretch: [1.5, 1.5, 1.5] }, armLeft: { turn: [0.3, 0, -0.7] }, root: { turn: [-0.08, side * -0.35, 0] }, crown: { turn: [-0.28, 0, side * 0.12] }, cloak: { turn: [0.2, 0, 0] } },
    strike: { armRight: { turn: [-0.9, -0.5, 0], stretch: [1.6, 1.6, 1.6] }, armLeft: { turn: [0.5, 0, -1] }, root: { turn: [0.18, side * 0.2, 0] }, crown: { turn: [0.6, 0, side * -0.1], shift: [0, 0.2, 0.5], glow: 0.8 }, pointsOdd: { glow: 0.8 }, cloak: { turn: [0.5, 0, 0] } },
  }),
}

const fullCrown: Motion = {
  swing: 0.12,
  recover: 0.7,
  keys: ({ isLast, side }) => ({
    ready: together(arms(-0.35, -0.5), points({ glow: 0.2 }), { root: { stretch: [1.1, 0.75, 1.1], turn: [0.25, 0, 0] }, crown: { shift: [0, -0.7, 0], turn: [0, side * 0.3, 0] }, cloak: { stretch: [1.15, 0.9, 1.15] } }),
    strike: together(arms(isLast ? 1.8 : 1), points({ glow: isLast ? 0.7 : 0.3 }), { root: { stretch: [0.95, isLast ? 1.22 : 1.08, 0.95], turn: [-0.1, 0, 0] }, crown: { shift: [0, isLast ? 0.9 : 0.35, 0], stretch: isLast ? [1.25, 1.1, 1.25] : [1.08, 1.05, 1.08] }, heart: { stretch: [1.5, 1.5, 1.5], glow: 0.2 }, cloak: { stretch: [1.4, 1, 1.2] } }),
  }),
}

export const rig: Rig = {
  joints: {
    cloak: { at: [0, 2.4, -0.6] },
    crown: { at: [0, 3.8, 0] },
    pointsOdd: { at: [0, 5.4, 0], on: 'crown' },
    heart: { at: [0, 5.4, 0], on: 'crown' },
    armLeft: { at: [-0.6, 2.2, 0] },
    armRight: { at: [0.6, 2.2, 0] },
    starNearLeft: { at: [-2.5, 2.5, 0.5] },
    starNearRight: { at: [2.5, 2.5, 0.5] },
    starFarLeft: { at: [-3, 1.4, -0.6] },
    starFarRight: { at: [3, 1.4, -0.6] },
  },
  motions: { crownBeams, ownStars, fanAndSlam, fullCrown },
  impact: { colour: '#fff0b0', glow: 1.1, height: 2.8, width: 0.7, lean: 0.2 },
  stride: (beat, isTurned) => (isTurned ? {
    root: { shift: [0, Math.abs(wave(beat, 2)) * 0.25, 0], turn: [0.08, 0, wave(beat, 2) * 0.07] },
    armLeft: { turn: [wave(beat, 2) * 0.6, 0, 0] },
    armRight: { turn: [-wave(beat, 2) * 0.6, 0, 0] },
    cloak: { turn: [0.3, 0, 0] },
  } : {}),
  sway: (beat, isTurned) => ({
    starNearLeft: { shift: [0, wave(beat, 4) * 0.45, 0], turn: [0, beat, 0] },
    starNearRight: { shift: [0, wave(beat, 4, 1) * 0.45, 0], turn: [0, beat, 0] },
    starFarLeft: { shift: [0, wave(beat, 4, 2) * 0.45, 0], turn: [0, -beat, 0] },
    starFarRight: { shift: [0, wave(beat, 4, 3) * 0.45, 0], turn: [0, -beat, 0] },
    heart: { turn: [0, beat * (isTurned ? 1.2 : 0.5), 0] },
    crown: { turn: [wave(beat, 8) * 0.05, 0, isTurned ? 0 : wave(beat, 4) * 0.05] },
    cloak: { turn: [0.06 + wave(beat, 2) * 0.05, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(arms(1.9 + wave(beat, 0.5) * 0.2, -0.4), points({ glow: Math.max(0, wave(beat, 0.5)) * 1.4 }), { crown: { turn: [wave(beat, 1) * 0.28, 0, wave(beat, 0.5) * 0.2] }, root: { turn: [0.1, 0, wave(beat, 2) * 0.12], shift: [0, 0.3, 0] } }),
    snap: together(arms(1.2), { root: { shift: [0, -0.5, 0], stretch: [1.18, 0.82, 1.18] }, crown: { shift: [0, 0.9, 0], turn: [0, 0.6, 0], glow: 1.6 }, heart: { stretch: [1.8, 1.8, 1.8], glow: 1.5 } }),
  },
  turned: { root: { shift: [0, -0.35, 0] } },
  sheds: { pointsOdd: { throw: [4, 8, -4], spin: [1.6, 0.6, 1], rests: 0.3 } },
}
