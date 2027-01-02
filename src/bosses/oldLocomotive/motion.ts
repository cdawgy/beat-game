import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wheels = (turn: number, lift = 0): Keys => eachSide('wheels', (side) => ({ turn: [turn, 0, 0], shift: [side * 0.12, lift, 0] }))
const puffs = (size: number, up = 0, back = 0): Keys => ({ smoke: { stretch: [size, size, size], shift: [0, up, back] } })

const shunt: Motion = {
  swing: 0.1,
  recover: 0.4,
  keys: ({ side }) => ({
    ready: together(wheels(side * 0.3, 0.18), puffs(1.6, 0.4), { root: { turn: [-0.07, 0, side * 0.04] }, rods: { shift: [0, 0.35 * side, -0.4] }, catcher: { turn: [-0.35, 0, 0] } }),
    strike: together(wheels(side * -0.3, -0.05), puffs(0.8, 0.2, -2.2), { root: { turn: [0.12, 0, 0], shift: [0, 0, 1.2], stretch: [0.94, 0.95, 1.14] }, rods: { shift: [0, -0.3 * side, 0.9], turn: [side * 0.12, 0, 0] }, catcher: { turn: [0.28, 0, 0], shift: [0, -0.25, 0.3], stretch: [1.25, 1, 1.2], glow: 0.9 } }),
  }),
}

const chargeAndSteam: Motion = {
  swing: 0.12,
  recover: 0.5,
  faces: 'start',
  impact: { height: 2.2, width: 0.9, lean: 0.6 },
  keys: ({ isFirst }) =>
    isFirst
      ? {
          ready: together(wheels(-0.2), puffs(1.25, 0.3), { root: { turn: [-0.24, 0, 0], shift: [0, 0.2, -1.6] }, rods: { shift: [0, 0.2, -0.5] } }),
          strike: together(wheels(0.25), puffs(0.75, 0.2, -2.4), { root: { turn: [0.2, 0, 0], shift: [0, -0.1, 1.4], stretch: [0.92, 0.92, 1.2] }, rods: { shift: [0, 0, 0.9] }, catcher: { turn: [0.25, 0, 0], glow: 0.6 } }),
        }
      : {
          ready: together(puffs(0.6, -0.8), { root: { stretch: [0.86, 1.08, 1] }, cab: { stretch: [0.8, 1, 1] }, chimney: { stretch: [1.15, 0.7, 1.15] } }),
          strike: together(puffs(1.7, 0.9), { root: { stretch: [1.16, 0.9, 1] }, cab: { stretch: [1.55, 1, 1.1], glow: 1.9 }, chimney: { stretch: [0.9, 1.3, 0.9] }, face: { shift: [0, 0, 0.2] } }),
        },
}

const steam: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { colour: '#f4f0ea', glow: 1.4, height: 5, width: 0.8, lean: 0.05 },
  keys: ({ side }) => ({
    ready: together(puffs(0.55, -1.9), { chimney: { stretch: [1.35, 0.42, 1.35], glow: 0.6 }, root: { stretch: [1.06, 0.88, 1.04], turn: [0, side * 0.12, 0] }, cab: { shift: [0, -0.2, 0] } }),
    strike: together(puffs(1.85, 1.8), { chimney: { stretch: [0.85, 1.65, 0.85], glow: 1.4 }, root: { stretch: [0.94, 1.12, 0.96], turn: [0, side * -0.12, 0] }, cab: { shift: [0, 0.25, 0] }, beard: { turn: [-0.3, 0, 0] } }),
  }),
}

const cinders: Motion = {
  swing: 0.12,
  impact: { colour: '#ff9040', glow: 1.7, height: 3, width: 0.8, lean: 0.2 },
  keys: ({ side }) => ({
    ready: together(puffs(0.85), { root: { turn: [-0.2, side * -0.14, 0], shift: [0, 0.3, -0.6] }, face: { stretch: [1.35, 1.15, 1.3], shift: [0, 0.1, 0] }, beard: { turn: [0.25, 0, 0] } }),
    strike: together(puffs(1.4, 0.8), { root: { turn: [0.2, side * 0.14, 0], shift: [0, -0.15, 0.6] }, face: { stretch: [0.9, 0.9, 1.35], shift: [0, -0.1, 0.5], glow: 0.9 }, beard: { turn: [-0.9, 0, 0], stretch: [1, 1.25, 1] }, catcher: { turn: [0.15, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    face: { at: [0, 2.75, 1.9] },
    beard: { at: [0, 2.4, 2.65], on: 'face' },
    chimney: { at: [0, 3.9, 0.9] },
    smoke: { at: [0, 6.4, 0.4] },
    wheelsLeft: { at: [-1.6, 0.85, -0.6] },
    wheelsRight: { at: [1.6, 0.85, -0.6] },
    rods: { at: [0, 1.05, -0.6] },
    cab: { at: [0, 2.7, -2.3] },
    catcher: { at: [0, 0.9, 2.3] },
  },
  motions: { shunt, chargeAndSteam, steam, cinders },
  impact: { colour: '#ffb030', glow: 1.5, height: 2.4, width: 0.8, lean: 0.4 },
  stride: (beat) => together(eachSide('wheels', (side) => ({ turn: [wave(beat, 1, side * 0.25) * 0.14, 0, 0] })), { rods: { shift: [0, wave(beat, 2) * 0.2, wave(beat, 2, 0.5) * 0.35] } }),
  sway: (beat, isTurned) => ({
    smoke: { shift: [wave(beat, 4) * 0.25, wave(beat, 2) * 0.22, 0], stretch: isTurned ? [1 + wave(beat, 1) * 0.12, 1 + wave(beat, 1) * 0.12, 1 + wave(beat, 1) * 0.12] : [1, 1, 1] },
    beard: { turn: [wave(beat, 2) * 0.06, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(puffs(0.5, -1.5), { root: { turn: [0, wave(beat, 0.5) * 0.1, wave(beat, 1) * 0.16] }, chimney: { turn: [0, 0, wave(beat, 0.5) * 0.4], glow: 1.6 }, cab: { glow: 0.8 }, face: { shift: [0, wave(beat, 0.5) * 0.15, 0] } }),
    snap: together(puffs(1.35, 1.6), { root: { turn: [-0.25, 0, 0], stretch: [1.15, 0.85, 1.1] }, chimney: { shift: [0, 1.4, 0], turn: [0, 0, 0.5] }, beard: { turn: [-0.8, 0, 0] } }),
  },
  turned: { smoke: { shift: [0, -1.9, 0.4], stretch: [1.1, 0.8, 1.1] }, face: { glow: 0.35 } },
  sheds: { chimney: { throw: [6, 10, -3], spin: [2.5, 0, 3], rests: 0.5 } },
}
