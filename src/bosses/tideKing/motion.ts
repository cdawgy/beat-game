import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const arm = (way: number, lift: number, out = 0, across = 0): Keys => ({ [way < 0 ? 'armLeft' : 'armRight']: { turn: [lift, across, way * out] } })
const trident = (tip: number, roll = 0, rise = 0): Keys => ({ trident: { turn: [tip, 0, roll], shift: [0, rise, 0] } })
const tides = (wide: number, tall = 1, turn = 0): Keys => ({ wave: { stretch: [wide, tall, wide], turn: [0, turn, 0] } })
const cloak = (lift: number, wide = 1): Keys => ({ cloak: { turn: [lift, 0, 0], stretch: [wide, 1, 1] } })
const head = (pitch: number, yaw = 0): Keys => ({ head: { turn: [pitch, yaw, 0] } })

const springTide: Motion = {
  swing: 0.14,
  recover: 0.7,
  faces: 'nothing',
  impact: { colour: '#c8fff4', glow: 1.5, height: 5, width: 1.2 },
  keys: ({ note, notes, isLast }) => {
    const share = note / Math.max(1, notes - 1)
    if (isLast) return {
      ready: together(arm(-1, -0.6, 2), arm(1, -0.6, 2), trident(0.6, 0.94, 1.4), head(-0.4), tides(1.3, 1.2), cloak(-0.3, 1.3), { root: { shift: [0, 1.8, 0], stretch: [0.94, 1.12, 0.94] } }),
      strike: together(arm(-1, -0.9, 0.3, 0.5), arm(1, -0.9, 0.2, -0.5), trident(Math.PI + 0.9, 0, -0.6), head(0.5), tides(1.7, 0.6), cloak(0.5, 1.5), { root: { shift: [0, -0.9, 0], turn: [0.25, 0, 0], stretch: [1.15, 0.82, 1.15] } }),
    }
    return {
      ready: together(arm(-1, -0.4, 1.7), arm(1, -0.4, 1.7), trident(0.4, -0.13, share * 1.6), head(-0.2), tides(1.05 + share * 0.3, 1.1), cloak(-0.2, 1.1), { root: { shift: [0, share, 0], turn: [-0.08, 0, 0] } }),
      strike: together(arm(-1, -0.6, 2.05), arm(1, -0.6, 2.05), trident(0.6, -0.48, 0.8 + share * 1.6), head(-0.35), tides(1.3 + share * 0.3, 0.9, note * 0.7), cloak(-0.35, 1.35), { root: { shift: [0, 0.5 + share, 0], stretch: [1.06, 1.04, 1.06] } }),
    }
  },
}

const followingSlams: Motion = {
  swing: 0.09,
  impact: { height: 6, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(arm(-1, -2.3, 0.35), arm(1, 0.2, 0.3), head(-0.25, side * 0.15), tides(0.95, 1.1), { armLeft: { glow: 0.5 }, root: { turn: [-0.18, -0.3, side * 0.06], shift: [0, 0.8, 0] } }),
    strike: together(arm(-1, -0.5, -0.1, 0.3), arm(1, 0.1, 0.5), head(0.35), tides(1.25, 0.82), cloak(0.3), { root: { turn: [0.3, 0.2, side * -0.06], shift: [0, -0.5, 0.5] } }),
  }),
}

const spray: Motion = {
  swing: 0.1,
  faces: 'nothing',
  impact: { colour: '#c8fff4', glow: 1.4, height: 2.2, width: 0.9, lean: 0.8 },
  keys: ({ note }) => ({
    ready: together(arm(-1, -0.9, -0.2, 0.9), arm(1, -0.5, -0.2, -0.9), trident(0.5), head(0.45), tides(0.5, 1.25, note * 0.26 - 0.4), cloak(0.1, 0.5), { root: { turn: [0.15, note * 0.26 - 0.3, 0], shift: [0, 0.7, 0], stretch: [0.86, 1.08, 0.86] } }),
    strike: together(arm(-1, -0.2, 1.2), arm(1, -0.2, 1.2), trident(0.1, -1.2), head(-0.2), tides(1.4, 0.75, note * 0.26 + 0.4), cloak(-0.4, 1.4), { root: { turn: [0, note * 0.26 + 0.3, 0], shift: [0, -0.4, 0], stretch: [1.14, 0.9, 1.14] } }),
  }),
}

const greatBeam: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#b4ff30', glow: 1.7, height: 3, width: 1.1, lean: 1 },
  keys: () => ({
    ready: together(arm(1, 0.9, 0.3), arm(-1, -1.4, 0.2, 0.3), trident(Math.PI / 2 - 0.9), head(0.15, -0.3), tides(0.9, 1.1), cloak(0.35, 1.2), { trident: { shift: [0, 1.2, 0], glow: 0.6 }, root: { turn: [-0.2, 0.5, 0], shift: [0, 0.3, -1.2] } }),
    strike: together(arm(1, -1.15, 0), arm(-1, 0.7, 0.4), trident(Math.PI / 2 + 1.15), head(0, 0.1), tides(1.15, 0.9), cloak(-0.5, 0.9), { trident: { shift: [0, 0, 1.2], stretch: [1.25, 1.25, 1.25], glow: 1.5 }, root: { turn: [0.2, -0.25, 0], shift: [0, -0.1, 1.2] } }),
  }),
}

export const rig: Rig = {
  joints: {
    armLeft: { at: [-2, 4.5, 0] },
    armRight: { at: [2, 4.5, 0] },
    trident: { at: [3.3, 2.4, 2], on: 'armRight' },
    head: { at: [0, 5.1, 0.3] },
    crown: { at: [0, 6.5, 0.25], on: 'head' },
    ribs: { at: [0, 3.4, 0.5] },
    wave: { at: [0, 0, 0] },
    cloak: { at: [0, 4.8, -0.8] },
  },
  motions: { followingSlams, spray, greatBeam, springTide },
  impact: { colour: '#b4ff60', glow: 1.6, height: 3, width: 1 },
  sway: (beat, isTurned) => ({
    wave: { turn: [0, beat * 0.25, 0], stretch: [1, 1 + wave(beat, 2) * 0.07, 1] },
    ribs: { stretch: [1 + Math.abs(wave(beat, isTurned ? 1 : 2)) * 0.08, 1, 1] },
    cloak: { turn: [wave(beat, 4) * 0.09, 0, 0] },
    armLeft: { turn: [wave(beat, 4) * 0.07, 0, 0] },
    head: { turn: [0, wave(beat, 8) * 0.18, 0] },
  }),
  turning: {
    stagger: (beat) => together(arm(-1, -2.6, -0.2), arm(1, 0.3, 0.4), trident(-0.3, 0.2), head(0.35 + wave(beat, 0.5) * 0.15, wave(beat, 1) * 0.4), tides(1 + wave(beat, 1) * 0.15), { crown: { shift: [0, 0.35, 0], turn: [0, wave(beat, 0.5) * 0.4, wave(beat, 0.5) * 0.3], glow: 1 }, root: { turn: [0.15, 0, wave(beat, 0.5) * 0.08] } }),
    snap: together(arm(-1, -0.4, 1.6), arm(1, -0.4, 1.6), head(-0.55), tides(1.6, 0.7), cloak(-0.5, 1.4), { ribs: { stretch: [1.3, 1.15, 1.3], glow: 1 }, root: { shift: [0, 1.2, 0], stretch: [1.1, 1.1, 1.1] } }),
  },
  turned: { wave: { stretch: [0.5, 0.9, 0.5] }, cloak: { stretch: [0.5, 0.5, 0.5] }, ribs: { stretch: [1.2, 1.1, 1.2], glow: 0.4 } },
  sheds: { crown: { throw: [5, 7, 5], spin: [2.2, 0.6, -1.4], rests: 0.4 } },
}
