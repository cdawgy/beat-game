import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const arms = (lift: number, forward = 0): Keys => eachSide('arm', (side) => ({ turn: [forward, 0, side * lift] }))
const fist = (side: number, up: number, ahead: number, size = 1, glow = 0): Keys => ({ [sided('fist', side)]: { shift: [0, up, ahead], stretch: [size, size, size], glow } })
const fists = (up: number, ahead: number, size = 1): Keys => together(fist(-1, up, ahead, size), fist(1, up, ahead, size))

const driven = (side: number): Keys => together({ [sided('arm', side)]: { turn: [0.75, 0, side * -0.35], stretch: [1.25, 1.25, 1.25] } }, fist(side, -0.35, 0.2, 1.6, 0.6))
const raised = (side: number): Keys => together({ [sided('arm', side)]: { turn: [-0.6, 0, side * 0.85] } }, fist(side, 0.45, -0.1, 1.5, 0.8))

const walkingSlam: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { height: 2.4, width: 0.9, lean: 0.6 },
  keys: ({ side }) => ({
    ready: together(raised(side), { root: { turn: [-0.32, side * -0.3, 0], shift: [0, 0.6, -0.5] }, head: { turn: [-0.15, 0, 0] } }),
    strike: together({ [sided('arm', side)]: { turn: [0.5, 0, side * -0.25], stretch: [1.45, 1.45, 1.45] } }, fist(side, -0.4, 0.3, 1.8, 1), { root: { turn: [0.42, side * 0.25, 0], shift: [0, -0.3, 0.9] }, head: { turn: [0.15, 0, 0] } }),
  }),
}

const twoPaths: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { height: 2.4, width: 1.1, lean: 0.9 },
  keys: () => ({
    ready: together(arms(0.95, -0.4), fists(0.5, 0, 1.4), { root: { turn: [-0.24, 0, 0], shift: [0, 0.8, 0], stretch: [1.05, 1.06, 1] }, chest: { glow: 0.5 } }),
    strike: together(arms(-0.3, 0.55), fists(-0.35, 0.25, 1.7), { root: { turn: [0.32, 0, 0], shift: [0, -0.4, 0.6], stretch: [1.12, 0.88, 1.08] }, chest: { glow: 0.9 } }),
  }),
}

const standingStones: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'nothing',
  impact: { height: 2.8, width: 0.7, lean: 0.2 },
  keys: ({ side }) => ({
    ready: together(arms(0.35), { head: { turn: [0, side * 1.57, 0], shift: [0, 0.6, 0] }, gullet: { stretch: [1.2, 0.5, 1.2] }, root: { shift: [0, 0.6, 0], stretch: [0.95, 1.06, 0.95] } }),
    strike: together(arms(-0.3), { head: { turn: [0, side * -0.4, 0], shift: [0, -0.3, 0] }, gullet: { stretch: [1.25, 2.1, 1.25], turn: [0, side * 0.4, 0], glow: 1.4 }, root: { shift: [0, -0.3, 0], stretch: [1.08, 0.92, 1.08] } }),
  }),
}

const shrineLines: Motion = {
  swing: 0.12,
  recover: 0.8,
  faces: 'nothing',
  impact: { colour: '#f0dc20', height: 3, width: 0.8, lean: 0.1 },
  keys: ({ note, side }) => {
    const striker = note % 2 ? 1 : -1
    const lifted = note ? together(raised(striker), driven(-striker)) : together(raised(-1), raised(1))
    const landed = note ? together(driven(striker), driven(-striker)) : together(driven(striker), raised(-striker))
    return {
      ready: together(lifted, { head: { glow: 0.9, turn: [-0.2, 0, 0] }, chest: { glow: 0.3 }, root: { shift: [0, 0.5, 0] } }),
      strike: together(landed, { head: { glow: 0.4, turn: [0.2, side * 0.15, 0] }, chest: { glow: 1 }, gullet: { stretch: [1.2, 1.2, 1.2], glow: 0.8 }, root: { shift: [0, -0.5, 0], stretch: [1.08, 0.92, 1.08], turn: [0.08, 0, side * -0.07] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    gullet: { at: [0, 0.5, 0] },
    chest: { at: [0, 2.5, 0] },
    head: { at: [0, 4.3, 0.1] },
    armLeft: { at: [-1.6, 3.9, 0] },
    armRight: { at: [1.6, 3.9, 0] },
    fistLeft: { at: [-2.9, 2.6, 1.2], on: 'armLeft' },
    fistRight: { at: [2.9, 2.6, 1.2], on: 'armRight' },
  },
  motions: { walkingSlam, twoPaths, standingStones, shrineLines },
  impact: { colour: '#f0dc20', glow: 1.3, height: 2.4, width: 0.9, lean: 0.5 },
  stride: (beat) => ({
    armLeft: { turn: [wave(beat, 2) * 0.3, 0, 0] },
    armRight: { turn: [-wave(beat, 2) * 0.3, 0, 0] },
    root: { turn: [0, 0, wave(beat, 2) * 0.07] },
  }),
  sway: (beat, isTurned) => ({
    gullet: { stretch: [1 + wave(beat, 2) * 0.05, 1 + wave(beat, 1) * 0.08, 1 + wave(beat, 2) * 0.05] },
    head: { turn: [0, wave(beat, 8) * 0.12, 0] },
    root: { turn: [0, isTurned ? wave(beat, 4) * 0.22 : 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(arms(-0.2, -1.6), fists(1.2, -0.6), { head: { turn: [wave(beat, 0.5) * 0.15, 0, wave(beat, 1) * 0.35], shift: [wave(beat, 1) * 0.3, 0.2, 0], glow: 1 }, root: { turn: [-0.1, 0, wave(beat, 1) * 0.08] } }),
    snap: together(arms(1, -0.4), fists(0.8, 0, 1.4), { root: { turn: [-0.3, 0, 0], shift: [0, 0.8, 0] }, chest: { glow: 1.2 }, gullet: { stretch: [1.3, 1.8, 1.3], glow: 1 } }),
  },
  turned: { chest: { glow: 0.5 }, gullet: { glow: 0.5 }, armLeft: { turn: [-0.5, 0, 0] }, armRight: { turn: [-0.2, 0, 0] } },
  sheds: { head: { throw: [6, 7, 3], spin: [2.6, 0.5, -3], rests: 1 } },
}
