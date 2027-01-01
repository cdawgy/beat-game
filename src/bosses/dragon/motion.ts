import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wings = (lift: number, sweep = 0): Keys => eachSide('wing', (side) => ({ turn: [0, side * sweep, side * lift] }))
const legsTucked = together(eachSide('foreleg', () => ({ turn: [0.9, 0, 0], shift: [0, 0.4, 0] })), eachSide('hindleg', () => ({ turn: [1.1, 0, 0], shift: [0, 0.3, 0] })))

const breath: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { height: 4.5, width: 1.3, lean: 0.35 },
  keys: ({ side }) => ({
    ready: together(wings(0.35, 0.3), { root: { turn: [-0.12, 0, 0], shift: [0, 0, -0.8] }, neck: { turn: [-0.65, side * 0.12, 0] }, head: { turn: [0.35, 0, 0] }, jaw: { turn: [-0.1, 0, 0], glow: 1.6 }, tail: { turn: [0.2, side * 0.3, 0] } }),
    strike: together(wings(-0.2, -0.3), { root: { turn: [0.16, 0, 0], shift: [0, 0, 1.1] }, neck: { turn: [0.55, 0, 0] }, head: { turn: [-0.5, 0, 0] }, jaw: { turn: [0.7, 0, 0], glow: 2.5 }, tail: { turn: [-0.3, -side * 0.3, 0] } }),
  }),
}

const rain: Motion = {
  swing: 0.1,
  impact: { height: 3.6, width: 1.2, lean: 0.2 },
  keys: ({ side }) => ({
    ready: together(wings(0.7), { root: { turn: [-0.42, 0, 0], shift: [0, 0.6, -0.6] }, neck: { turn: [-0.3, side * 0.2, 0] }, head: { turn: [0.3, 0, 0] }, jaw: { glow: 1.4 }, forelegLeft: { turn: [-0.8, 0, 0] }, forelegRight: { turn: [-0.8, 0, 0] } }),
    strike: together(wings(-0.15), { root: { turn: [-0.5, 0, side * 0.12], shift: [0, 1, 0] }, neck: { turn: [-0.75, side * 0.35, 0] }, head: { turn: [-0.45, 0, 0] }, jaw: { turn: [0.75, 0, 0], glow: 2.5 }, forelegLeft: { turn: [-1.2, 0, 0] }, forelegRight: { turn: [-1.2, 0, 0] }, tail: { turn: [0.4, 0, 0] } }),
  }),
}

const flight: Motion = {
  swing: 0.12,
  recover: 0.35,
  faces: 'start',
  impact: { height: 5.5, width: 1.5, lean: 0.3 },
  keys: ({ isFirst, isLast, side }) => ({
    ready: isFirst
      ? together(wings(0.95, 0.25), legsTucked, { root: { turn: [-0.35, 0, 0], shift: [0, 11, -3], stretch: [1.12, 1.12, 1.12] }, neck: { turn: [0.5, 0, 0] }, head: { turn: [0.3, 0, 0] }, jaw: { glow: 1.5 }, tail: { turn: [-0.5, 0, 0] } })
      : together(wings(0.8, 0.15), legsTucked, { root: { turn: [0.1, 0, side * 0.18], shift: [0, 5.2, 0] }, neck: { turn: [0.55, 0, 0] }, jaw: { turn: [0.55, 0, 0], glow: 2 }, tail: { turn: [0.15, side * 0.25, 0] } }),
    strike: isLast
      ? together(wings(1.1, -0.2), eachSide('foreleg', () => ({ turn: [-0.7, 0, 0] })), { root: { turn: [-0.3, 0, 0], stretch: [1.15, 0.8, 1.15] }, neck: { turn: [-0.4, 0, 0] }, head: { turn: [-0.3, 0, 0] }, jaw: { turn: [0.7, 0, 0], glow: 1.5 }, tail: { turn: [0.35, 0, 0] } })
      : together(wings(-0.55, -0.1), legsTucked, { root: { turn: [0.2, 0, -side * 0.12], shift: [0, 4, 0] }, neck: { turn: [0.75, 0, 0] }, head: { turn: [-0.2, 0, 0] }, jaw: { turn: [0.75, 0, 0], glow: 2.5 }, tail: { turn: [0.05, -side * 0.2, 0] } }),
  }),
}

const ring: Motion = {
  swing: 0.12,
  hop: 1,
  keys: ({ side }) => ({
    ready: together(wings(1.15, -0.3), { root: { turn: [-0.15, 0, 0], shift: [0, 0.8, 0], stretch: [0.95, 1.1, 0.95] }, neck: { turn: [-0.3, 0, 0] }, tail: { turn: [0.1, side * 0.7, 0] }, tailTip: { turn: [0, side * 0.6, 0] } }),
    strike: together(wings(-0.5, 0.2), { root: { turn: [0.1, 0, 0], stretch: [1.15, 0.8, 1.15] }, neck: { turn: [0.2, -side * 0.3, 0] }, jaw: { turn: [0.4, 0, 0], glow: 1 }, tail: { turn: [0.1, -side * 0.8, 0] }, tailTip: { turn: [0, -side * 0.8, 0], glow: 1 } }),
  }),
}

export const rig: Rig = {
  joints: {
    neck: { at: [0, 3, 1.8] },
    head: { at: [0, 5, 3.8], on: 'neck' },
    jaw: { at: [0, 4.85, 4.5], on: 'head' },
    tail: { at: [0, 2.5, -2.2] },
    tailTip: { at: [0, 1.9, -4.2], on: 'tail' },
    wingLeft: { at: [-1.1, 3.6, 0.8] },
    wingRight: { at: [1.1, 3.6, 0.8] },
    forelegLeft: { at: [-1.15, 1.9, 1.2] },
    forelegRight: { at: [1.15, 1.9, 1.2] },
    hindlegLeft: { at: [-1.15, 1.9, -1.5] },
    hindlegRight: { at: [1.15, 1.9, -1.5] },
  },
  motions: { breath, rain, flight, ring },
  impact: { colour: '#ff9a2e', glow: 1.7, height: 3, width: 1.2 },
  stride: (beat, isTurned): Keys =>
    isTurned
      ? {}
      : {
          forelegLeft: { turn: [wave(beat, 2) * 0.5, 0, 0] },
          hindlegRight: { turn: [wave(beat, 2, 0.3) * 0.5, 0, 0] },
          forelegRight: { turn: [-wave(beat, 2) * 0.5, 0, 0] },
          hindlegLeft: { turn: [-wave(beat, 2, 0.3) * 0.5, 0, 0] },
        },
  sway: (beat, isTurned) => ({
    neck: { turn: [wave(beat, 4) * 0.06, wave(beat, 8) * 0.12, 0] },
    tail: { turn: [0, wave(beat, 4) * 0.22, 0] },
    tailTip: { turn: [0, wave(beat, 4, 0.7) * 0.35, 0] },
    ...(isTurned ? wings(wave(beat, 1) * 0.28) : {}),
    root: { shift: [0, isTurned ? -wave(beat, 1, 0.15) * 0.35 : 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(wings(-0.25 + wave(beat, 0.5) * 0.12), { root: { turn: [0.2, 0, wave(beat, 0.5) * 0.06], stretch: [1.05, 0.85, 1.05] }, neck: { turn: [0.6, 0, 0] }, jaw: { glow: 2 }, tail: { turn: [-0.2, 0, 0] } }),
    snap: together(wings(1), { root: { turn: [-0.5, 0, 0], shift: [0, 2.5, 0] }, neck: { turn: [-0.5, 0, 0] }, head: { turn: [-0.3, 0, 0] }, jaw: { turn: [0.8, 0, 0], glow: 2.5 } }),
  },
  turned: together(legsTucked, { root: { shift: [0, 2.3, 0] }, jaw: { turn: [0.3, 0, 0], glow: 1.4 }, wingLeft: { glow: 0.45 }, wingRight: { glow: 0.45 } }),
}
