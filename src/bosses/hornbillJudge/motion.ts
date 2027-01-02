import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const neck = (pitch: number, length = 1, swing = 0): Keys => ({ neck: { turn: [pitch, swing, 0], stretch: [1, length, 1] } })
const head = (pitch: number, size = 1, glow = 0): Keys => ({ head: { turn: [pitch, 0, 0], stretch: [size, size, size], glow } })
const wings = (lift: number, forward = 0, spread = 1): Keys => eachSide('wing', (side) => ({ turn: [0, -side * forward, side * lift], stretch: [spread, 1, 1] }))
const gavel = (lift: number, size = 1, glow = 0): Keys => ({ wingRight: { turn: [-lift, 0, lift * 0.35] }, gavel: { turn: [-lift * 0.5, 0, 0], stretch: [size, size, size], glow } })

const verdict: Motion = {
  swing: 0.09,
  recover: 0.6,
  impact: { colour: '#ffa94d', glow: 1.4, height: 2.2, width: 0.8, lean: 0.8 },
  keys: ({ note, notes, isLast, side }) => {
    const raised = 0.5 + (note / Math.max(1, notes - 1)) * 1.1
    return {
      ready: together(neck(-0.6, 0.8), head(-0.25), wings(0.25, 0, 1), gavel(raised, 1 + note * 0.12, note * 0.25), { root: { turn: [-0.14, -side * 0.15, 0], shift: [0, isLast ? 0.8 : 0.2, -0.5] } }),
      strike: isLast
        ? together(neck(0.5, 1.15), head(0.2, 1.15, 0.6), wings(-0.1, 0.3), { wingRight: { turn: [0.5, -0.8, -0.2] }, gavel: { turn: [1.5, 0, 0], shift: [0, -0.6, 0.8], stretch: [2, 2, 2], glow: 1.4 }, root: { turn: [0.22, 0, 0], shift: [0, -0.5, 0.5], stretch: [1.14, 0.86, 1.08] } })
        : together(neck(1, 1.5), head(-0.3, 1.1, 0.5), wings(0.35), gavel(raised, 1 + note * 0.12, note * 0.25), { root: { turn: [0.16, side * 0.1, 0], shift: [0, -0.2, 0.8] } }),
    }
  },
}

const feathers: Motion = {
  swing: 0.1,
  faces: 'nothing',
  keys: ({ side }) => ({
    ready: together(wings(-0.25, 1.9, 1), neck(0.5, 0.8), head(0.2), { gavel: { turn: [0.6, 0, 0] }, root: { turn: [0, side * -1.1, 0], stretch: [0.88, 1.04, 0.88] } }),
    strike: together(wings(0.65, -0.25, 1.5), neck(-0.45, 1.2), head(-0.3, 1.1), { root: { turn: [0, side * 0.9, 0], shift: [0, 0.4, 0], stretch: [1.12, 0.96, 1.12] } }),
  }),
}

const peck: Motion = {
  swing: 0.2,
  hop: 1.5,
  recover: 0.6,
  impact: { colour: '#ffa94d', glow: 1.4, height: 2.4, width: 1 },
  keys: ({ shapes: [{ centre }], attack: { notes }, note }) => {
    const from = note ? notes[note - 1].shapes[0].centre : undefined
    return {
      ready: together(neck(-0.4, 1.35), head(-0.4), wings(0.8, -0.2, 1.2), gavel(0.6), { root: { turn: [-0.2, 0, 0], shift: [0, 0.4, 0], stretch: [0.95, 1.08, 0.95], ...(from && { at: [from.x, 0, from.z] }) } }),
      strike: together(neck(1.25, 1.35), head(0.35, 1.15, 0.8), wings(0.1, -0.6, 1.1), gavel(-0.2), { root: { turn: [0.4, 0, 0], shift: [0, -0.4, -2], stretch: [1.08, 0.9, 1.04], at: [centre.x, 0, centre.z] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    neck: { at: [0, 6, 0] },
    head: { at: [0, 7.4, -0.1], on: 'neck' },
    wig: { at: [0, 7.3, -0.5], on: 'head' },
    wingLeft: { at: [-1.25, 5.8, -0.1] },
    wingRight: { at: [1.25, 5.8, -0.1] },
    gavel: { at: [4.15, 6, 0.95], on: 'wingRight' },
  },
  motions: { verdict, feathers, peck },
  impact: { colour: '#ffa94d', glow: 1.3, height: 2, width: 1 },
  stride: (beat) => ({
    root: { turn: [0, 0, wave(beat, 2) * 0.08] },
    neck: { turn: [Math.abs(wave(beat, 2)) * 0.2, 0, 0] },
    wingLeft: { turn: [0, 0, -wave(beat, 2) * 0.1] },
    wingRight: { turn: [0, 0, wave(beat, 2) * 0.1] },
  }),
  sway: (beat, isTurned) => ({
    head: { turn: [wave(beat, 2) * 0.06, wave(beat, 4) * 0.18, isTurned ? wave(beat, 1) * 0.12 : 0] },
    gavel: { turn: [0, 0, wave(beat, 4) * 0.07] },
  }),
  turning: {
    stagger: (beat) => together(wings(0.5 + wave(beat, 0.5) * 0.4, 0, 1.1), neck(-0.3, 1.1, wave(beat, 1) * 0.5), head(wave(beat, 0.5) * 0.35), { wig: { shift: [0, 0.5 + Math.abs(wave(beat, 0.5)) * 0.5, 0], turn: [0, 0, wave(beat, 0.5) * 0.3] }, root: { turn: [0, 0, wave(beat, 0.5) * 0.12] } }),
    snap: together(wings(1, -0.3, 1.4), neck(-0.7, 1.4), head(-0.5, 1.1), gavel(0.8), { root: { shift: [0, 1.2, 0], stretch: [1.08, 1.1, 1.08] } }),
  },
  turned: { neck: { turn: [0.25, 0, 0], stretch: [1, 1.15, 1] } },
  sheds: { wig: { throw: [-6, 9, -2], spin: [3, 1, 2] } },
}
