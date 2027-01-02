import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const arms = (lift: number, out = 0): Keys => eachSide('arm', (side) => ({ turn: [lift, 0, side * out] }))
const sticks = (tip: number, cross = 0): Keys => eachSide('stick', (side) => ({ turn: [tip, 0, side * -cross] }))
const oneArm = (which: number, lift: number, out = 0): Keys => ({ [sided('arm', which)]: { turn: [lift, 0, which * out] } })
const oneStick = (which: number, tip: number): Keys => ({ [sided('stick', which)]: { turn: [tip, 0, 0] } })
const oneLeg = (which: number, lift: number, up = 0): Keys => ({ [sided('leg', which)]: { turn: [lift, 0, 0], shift: [0, up, 0] } })
const drumHit = (glow: number): Keys => ({ drum: { stretch: [1 + glow * 0.18, 1 + glow * 0.18, 1], glow } })

const iceWeb: Motion = {
  swing: 0.09,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#c8f0ff', glow: 1.5, height: 1.8, width: 0.6 },
  keys: ({ note, isTurned }) => {
    const sunk = (times: number) => -0.3 * Math.min(times, 4)
    return {
      ready: together(arms(-2, -0.2), sticks(-0.5, 1.1), { root: { turn: [-0.15, 0, 0], shift: [0, sunk(note) + 0.3, 0] }, head: { turn: [-0.25, 0, 0] } }),
      strike: together(arms(isTurned ? 0.3 : -0.25, isTurned ? 0.35 : 0), sticks(0.6, isTurned ? 0 : 0.35), drumHit(isTurned ? 0 : 1.4), { ice: { glow: 1.2 }, root: { turn: [isTurned ? 0.18 : 0.14, 0, 0], shift: [0, sunk(note + 1), 0], stretch: [1.08, 0.93, 1.08] }, head: { turn: [0.25, 0, 0] } }),
    }
  },
}

const warDrum: Motion = {
  swing: 0.09,
  keys: ({ side, isTurned }) => ({
    ready: together(oneArm(side, -2.2, 0.35), oneStick(side, -0.8), oneArm(-side, -0.2), { root: { turn: [-0.12, side * 0.4, 0] }, head: { turn: [0, side * -0.3, 0] } }),
    strike: together(oneArm(side, isTurned ? 0.35 : -0.2, isTurned ? 0.2 : 0), oneStick(side, 0.8), oneArm(-side, -1.1, 0.2), drumHit(isTurned ? 0 : 1), { root: { turn: [isTurned ? 0.2 : 0.22, side * -0.35, 0], stretch: [1.06, 0.93, 1.06] }, head: { turn: [0.2, side * 0.25, 0] } }),
  }),
}

const drumAndStamp: Motion = {
  swing: 0.11,
  keys: ({ note, isTurned }) => {
    const side = Math.floor(note / 2) % 2 ? -1 : 1
    if (note % 2)
      return {
        ready: together(arms(-1.9, 0.5), sticks(-0.6), { root: { turn: [-0.35, 0, 0], shift: [0, 0.3, -0.5] }, head: { turn: [-0.2, 0, 0] } }),
        strike: together(arms(isTurned ? 0.35 : -0.25, isTurned ? 0.25 : 0), sticks(0.7), drumHit(isTurned ? 0 : 1.2), { root: { turn: [0.2, 0, 0], stretch: [1.08, 0.92, 1.08] }, head: { turn: [0.2, 0, 0] } }),
      }
    return {
      ready: together(oneLeg(side, -0.9, 0.9), arms(-0.5, 0.7), { root: { turn: [-0.2, 0, side * 0.18], shift: [0, 0.4, 0] } }),
      strike: together(oneLeg(side, 0, 0), arms(-0.1, 0.4), { ice: { glow: 1 }, root: { turn: [0.15, 0, side * -0.08], stretch: [1.14, 0.84, 1.14] } }),
    }
  },
}

const leapFromTheWall: Motion = {
  swing: 0.2,
  hop: 2,
  recover: 0.7,
  impact: { height: 3.4, width: 1 },
  keys: ({ side }) => ({
    ready: together(arms(0.8, 0.35), sticks(0.5), oneLeg(-1, -0.3), oneLeg(1, -0.3), { cloak: { turn: [0.1, 0, 0] }, root: { turn: [0.35, side * 0.15, 0], stretch: [1.15, 0.75, 1.15] }, head: { turn: [-0.35, 0, 0] } }),
    strike: together(arms(-0.9, 1.35), sticks(0.2), oneLeg(-1, 0.15), oneLeg(1, 0.15), { cloak: { turn: [0.9, 0, 0] }, root: { turn: [0.12, 0, 0], stretch: [1.2, 0.85, 1.2] }, ice: { glow: 1.2 } }),
  }),
}

export const rig: Rig = {
  joints: {
    drum: { at: [0, 2.9, 1.45] },
    armLeft: { at: [-1.75, 4.4, 0] },
    armRight: { at: [1.75, 4.4, 0] },
    stickLeft: { at: [-1.45, 3.25, 1.85], on: 'armLeft' },
    stickRight: { at: [1.45, 3.25, 1.85], on: 'armRight' },
    head: { at: [0, 4.7, 0] },
    ice: { at: [0, 4.4, 0] },
    cloak: { at: [0, 4.4, -0.8] },
    legLeft: { at: [-0.7, 1.8, 0] },
    legRight: { at: [0.7, 1.8, 0] },
  },
  motions: { iceWeb, warDrum, drumAndStamp, leapFromTheWall },
  impact: { colour: '#ffb060', glow: 1.2, height: 2.6, width: 0.9 },
  stride: (beat) => together(oneLeg(-1, wave(beat, 2) * 0.4), oneLeg(1, wave(beat, 2) * -0.4), { root: { turn: [0, 0, wave(beat, 2) * 0.05] }, cloak: { turn: [0.15 + wave(beat, 1) * 0.08, 0, 0] } }),
  sway: (beat) => ({
    head: { turn: [wave(beat, 4) * 0.05, wave(beat, 8) * 0.2, 0] },
    cloak: { turn: [wave(beat, 4) * 0.06, 0, wave(beat, 2) * 0.03] },
    armLeft: { turn: [wave(beat, 4) * 0.06, 0, 0] },
    armRight: { turn: [wave(beat, 4) * 0.06, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(arms(-0.9, -0.15), sticks(0.4, 0.6), { drum: { stretch: [1.2 + wave(beat, 0.25) * 0.1, 1.2, 1.2], turn: [0, 0, wave(beat, 0.5) * 0.35], glow: 1.5 }, root: { turn: [0.2, 0, wave(beat, 0.5) * 0.08] }, head: { turn: [0.4, 0, 0] } }),
    snap: together(arms(-1.3, 1.4), sticks(-0.4), { root: { turn: [-0.28, 0, 0], shift: [0, 0.6, 0], stretch: [1.1, 1.1, 1.1] }, head: { turn: [-0.45, 0, 0] }, ice: { glow: 2 } }),
  },
  turned: { ...arms(0.18, 0.2), head: { turn: [0.1, 0, 0] } },
  sheds: { drum: { throw: [1.5, 5, 6], spin: [3, 0.5, 2], rests: 0.5 } },
}
