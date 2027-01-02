import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const beam = (swung: number, long = 1): Keys => ({ arm: { turn: [swung, 0, 0], stretch: [1, long, long] }, weight: { turn: [swung, 0, 0], stretch: [1, long, long] } })
const tusks = (lift: number, long = 1): Keys => ({ tuskLeft: { turn: [lift, 0, 0], stretch: [long, long, long] }, tuskRight: { turn: [lift, 0, 0], stretch: [long, long, long] } })
const toss = (side: number) => ({
  ready: together(tusks(0.3), { head: { turn: [0.75, side * 0.4, 0], shift: [0, -0.4, 0] }, root: { turn: [0.16, side * -0.15, 0] } }),
  strike: together(tusks(-0.5, 1.6), { head: { turn: [-0.8, side * -0.3, 0], shift: [0, 0.6, 0.4], glow: 0.5 }, root: { turn: [-0.18, side * 0.1, 0] } }),
})

const lob: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { height: 2.6 },
  keys: ({ isTurned, side }) => (isTurned ? toss(side) : {
    ready: together(beam(-0.75, 1.3), { root: { turn: [-0.14, 0, 0] }, head: { turn: [-0.15, 0, 0] } }),
    strike: together(beam(2.1, 1.15), { root: { turn: [0.12, 0, 0] }, head: { turn: [0.3, 0, 0] }, frame: { turn: [0.06, 0, 0] } }),
  }),
}

const beamAndWeight: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.4, width: 0.9 },
  keys: ({ note, isTurned }) => {
    if (isTurned) {
      return note === 0 ? toss(1) : {
        ready: { head: { turn: [0.4, 0, 0] }, root: { turn: [-0.1, 0, 0] }, legs: { turn: [-0.6, 0, 0], shift: [0, 0.2, 0.4] } },
        strike: { head: { turn: [0.6, 0, 0], shift: [0, -0.3, 0] }, root: { turn: [0.38, 0, 0] }, legs: { turn: [1.35, 0, 0], shift: [0, 0.3, -0.8], stretch: [1, 1.35, 1.35] } },
      }
    }
    const down: Keys = together(beam(3.35, 1.45), { root: { turn: [0.26, 0, 0] }, head: { turn: [0.4, 0, 0], shift: [0, -0.4, 0] } })
    return note === 0
      ? { ready: together(beam(-0.8, 1.45), { root: { turn: [-0.2, 0, 0] } }), strike: down }
      : {
          ready: together(down, { weight: { glow: 0.8 } }),
          strike: together(beam(3.35, 1.45), { weight: { turn: [1.55, 0, 0], stretch: [1.3, 1.55, 1.55], glow: 1 }, root: { turn: [-0.12, 0, 0] }, head: { turn: [-0.35, 0, 0] } }),
        }
  },
}

const stoneThenCharge: Motion = {
  swing: 0.1,
  recover: 0.6,
  keys: (moment) => (!moment.isLast ? lob.keys(moment) : {
    ready: together(tusks(0.2), { root: { turn: [0.14, 0, 0], shift: [0, -0.2, -0.9] }, head: { turn: [0.6, 0, 0], shift: [0, -0.3, 0] }, legs: { turn: [-0.4, 0, 0] } }),
    strike: together(tusks(-0.2, 1.3), { root: { turn: [0.2, 0, 0], stretch: [0.92, 0.9, 1.2] }, head: { turn: [0.75, 0, 0], shift: [0, -0.35, 0.3] }, legs: { turn: [0.8, 0, 0] } }),
  }),
}

const volley: Motion = {
  swing: 0.07,
  recover: 0.4,
  keys: ({ isTurned, side }) => (isTurned ? toss(-side) : {
    ready: together(beam(-0.35, 1.2), { root: { turn: [-0.08, side * 0.3, 0] }, head: { turn: [0, side * -0.3, 0] } }),
    strike: together(beam(1.35, 1.1), { root: { turn: [0.14, side * -0.2, 0] }, head: { turn: [0.25, side * 0.2, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    frame: { at: [0, 2.8, -0.8] },
    arm: { at: [0, 4.7, -0.7] },
    weight: { at: [0, 4.7, -0.7] },
    head: { at: [0, 2, 1.8] },
    tuskLeft: { at: [-0.45, 1.45, 2.6], on: 'head' },
    tuskRight: { at: [0.45, 1.45, 2.6], on: 'head' },
    legs: { at: [0, 1.5, -1.5] },
  },
  motions: { lob, beamAndWeight, stoneThenCharge, volley },
  impact: { colour: '#ffc83c', glow: 1.4, height: 2.2, width: 0.8, lean: 0.5 },
  stride: (beat) => ({
    legs: { turn: [wave(beat, 1) * 0.35, 0, 0] },
    head: { turn: [wave(beat, 1, 0.25) * 0.08, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    arm: { turn: [wave(beat, 4) * 0.05, 0, 0] },
    head: { turn: [0, wave(beat, 4) * (isTurned ? 0.2 : 0.1), 0] },
  }),
  turning: {
    stagger: (beat) => together(beam(-0.3 + wave(beat, 0.5) * 0.25, 1.1), tusks(0.2), { root: { turn: [-0.12, 0, wave(beat, 0.5) * 0.1] }, head: { turn: [-0.5, wave(beat, 1) * 0.35, 0] } }),
    snap: together(tusks(-0.5, 1.5), { root: { turn: [0.3, 0, 0], stretch: [1.15, 0.85, 1.15] }, head: { turn: [0.6, 0, 0] } }),
  },
  turned: { tuskLeft: { stretch: [1.25, 1.25, 1.25], glow: 0.3 }, tuskRight: { stretch: [1.25, 1.25, 1.25], glow: 0.3 } },
  sheds: { arm: { throw: [6, 9, -3], spin: [1.4, 0.6, 2.2], rests: 0.5 }, weight: { throw: [-4, 7, 3], spin: [2, 1, -1.5], rests: 0.5 } },
}
