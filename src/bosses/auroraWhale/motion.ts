import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const heart = 2.95

const rolled = (angle: number, isTurned: boolean, yaw = 0): Keys => {
  const way = isTurned ? -1 : 1
  return { root: { turn: [0, yaw, angle], shift: [way * heart * Math.sin(angle), way * heart * (1 - Math.cos(angle)), 0] } }
}
const fins = (lift: number, sweep = 0): Keys => eachSide('fin', (side) => ({ turn: [0, side * sweep, side * lift] }))
const fin = (side: number, lift: number, sweep = 0, glow = 0): Keys => ({ [sided('fin', side)]: { turn: [0, side * sweep, side * lift], glow } })
const tail = (turn: number, lift = 0): Keys => ({ tail: { turn: [lift, turn, 0] }, flukes: { turn: [lift, turn * 0.6, 0] } })
const mouth = (open: number, glow = 0): Keys => ({ jaw: { turn: [open, 0, 0], glow } })

const curtain: Motion = {
  swing: 0.12,
  recover: 0.7,
  faces: 'start',
  impact: { height: 4.5, width: 1, lean: 0.05 },
  keys: ({ note, notes, side, isTurned }) => {
    const leading = -side
    const run = (note / Math.max(1, notes - 1) - 0.5) * 2.4
    return {
      ready: together(rolled(leading * 0.85, isTurned, leading * 0.35), fin(leading, 1.2, 0.2, 1.4), fin(-leading, -0.4), tail(leading * 0.6), { lights: { shift: [0, 0, -run], stretch: [1.05, 1.4, 0.6], glow: 0.8 } }),
      strike: together(rolled(-leading * 0.6, isTurned, -leading * 0.35), fin(leading, -0.8, -0.5), fin(-leading, 1, 0.1, 1.4), tail(-leading * 0.6), { lights: { shift: [0, 0, run], stretch: [1.1, 2, 0.7], glow: 1.8 }, horn: { glow: 1.2 } }),
    }
  },
}

const song: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'nothing',
  impact: { colour: '#c08aff', glow: 1.7, height: 3, width: 0.8 },
  keys: ({ note }) => ({
    ready: together(mouth(0.35, 0.8), fins(-0.35, 0.3), tail(0, 0.15), { root: { shift: [0, -0.6, 0], turn: [-0.08, 0, 0], stretch: [0.94, 0.94, 0.94] }, horn: { glow: 0.6 } }),
    strike: together(mouth(0.65, 1.8), fins(0.55 + note * 0.08, -0.15), tail(0, -0.2), { root: { shift: [0, 0.4, 0], turn: [-0.18, 0, 0], stretch: [1.16 + note * 0.02, 1.14, 1.08] }, lights: { stretch: [1.08, 1.6, 1.1], glow: 1.5 }, horn: { glow: 1.5 } }),
  }),
}

const fluke: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { colour: '#7affb0', glow: 1.7, height: 2.6, width: 0.9, lean: 0.4 },
  keys: ({ side, isTurned }) => ({
    ready: together(rolled(side * 0.15, isTurned, -side * 0.35), tail(side * 0.85, 0.15), fins(0.3, 0.35)),
    strike: together(rolled(-side * 0.2, isTurned, side * 0.4), tail(-side * 1, -0.1), fins(-0.2, -0.2), { flukes: { glow: 1.6 } }),
  }),
}

const breach: Motion = {
  swing: 0.16,
  recover: 0.6,
  hop: 2,
  impact: { colour: '#dcfff0', glow: 1.5, height: 3.4, width: 1.6 },
  keys: ({ isLast, side }) => ({
    ready: together(fins(-0.5, 0.55), tail(0, -0.4), mouth(0.1), { root: { turn: [0.42, side * 0.12, 0], shift: [0, -1.5, -0.4] } }),
    strike: together(fins(isLast ? 0.9 : 0.6, -0.2), tail(0, 0.45), mouth(0.55, 1.5), { root: { turn: [isLast ? -0.75 : -0.5, -side * 0.12, 0], shift: [0, 0.8, 0.5], stretch: isLast ? [1.18, 1.1, 1.18] : [1, 1, 1.06] }, lights: { glow: 1.5 } }),
  }),
}

const upsideDown: Keys = { root: { turn: [0, 0, Math.PI], shift: [0, heart * 2, 0] } }

export const rig: Rig = {
  joints: {
    finLeft: { at: [-1.3, 2.4, 1.1] },
    finRight: { at: [1.3, 2.4, 1.1] },
    tail: { at: [0, 3.2, -2.5] },
    flukes: { at: [0, 4.1, -5.05], on: 'tail' },
    jaw: { at: [0, 2.9, 0.4] },
    horn: { at: [0, 4.55, 2.6] },
    lights: { at: [0, 3.35, 0] },
  },
  motions: { curtain, song, fluke, breach },
  impact: { colour: '#7affb0', glow: 1.7, height: 2.8, width: 1 },
  sway: (beat, isTurned) => ({
    finLeft: { turn: [0, 0, -wave(beat, 4) * 0.18] },
    finRight: { turn: [0, 0, wave(beat, 4) * 0.18] },
    ...tail(wave(beat, 8) * 0.12, wave(beat, 4) * 0.14),
    lights: { glow: Math.max(0, wave(beat, 2)) * 0.6 },
    ...(isTurned ? mouth(0.15 + wave(beat, 2) * 0.1) : {}),
  }),
  turning: {
    stagger: (beat) => together(rolled(wave(beat, 2) * 0.45, false), fins(wave(beat, 1) * 0.6), tail(wave(beat, 0.5) * 0.4), mouth(0.4, 1), { horn: { stretch: [1.2, 1.2, 1.2], turn: [wave(beat, 0.25) * 0.15, 0, wave(beat, 0.5) * 0.2], glow: 2 } }),
    snap: together({ root: { turn: [0, 0, -Math.PI], shift: [0, -heart * 2, 0] } }, fins(0.9), mouth(0.6, 1.5), tail(0, 0.4)),
    recover: 1,
  },
  turned: together(upsideDown, { jaw: { glow: 0.4 }, lights: { glow: 0.9 } }),
  sheds: { horn: { throw: [3, 6, 5], spin: [3, 1, 2] } },
}
