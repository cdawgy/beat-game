import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const claws = (lift: number, open = 0): Keys => eachSide('claw', (way) => ({ turn: [-lift, way * open, 0] }))
const claw = (way: number, lift: number, open = 0, reach = 1): Keys => ({ [way < 0 ? 'clawLeft' : 'clawRight']: { turn: [-lift, way * open, 0], stretch: [reach, reach, reach] } })
const stalks = (droop: number, spread = 1): Keys => ({ eyes: { turn: [droop, 0, 0], stretch: [spread, 1, 1] } })

const clawSlam: Motion = {
  swing: 0.1,
  impact: { height: 2.6, width: 1.1 },
  keys: ({ side }) => ({
    ready: together(eachSide('claw', (way) => ({ turn: [-1.55, way * 0.6, 0], shift: [way * 0.3, 1.2, 0], stretch: [1.25, 1.25, 1.25] })), stalks(-0.25), { root: { turn: [-0.34, 0, side * 0.07], shift: [0, 0.6, -0.5] }, tower: { turn: [-0.12, 0, side * -0.08] }, legs: { stretch: [0.9, 1.15, 1] } }),
    strike: together(claws(-0.22, -0.3), stalks(0.35), { root: { turn: [0.24, 0, 0], shift: [0, -0.35, 0.7], stretch: [1.08, 0.9, 1.08] }, tower: { turn: [0.2, 0, 0] }, legs: { stretch: [1.15, 0.85, 1] } }),
  }),
}

const doubleClaw: Motion = {
  swing: 0.1,
  impact: { height: 2.2 },
  keys: ({ side }) => ({
    ready: together(claw(side, 0.75, -0.95), claw(-side, 0.3, -0.95), stalks(-0.1, 0.6), { root: { turn: [-0.14, 0, 0], shift: [0, 0.3, -0.3], stretch: [0.94, 1.06, 1] }, tower: { turn: [-0.08, side * 0.2, 0] } }),
    strike: together(claws(-0.1, 0.85), stalks(0.2, 1.6), { root: { turn: [0.16, side * 0.12, 0], shift: [0, -0.2, 0.4], stretch: [1.14, 0.9, 1] }, tower: { turn: [0.1, side * -0.2, 0] }, legs: { stretch: [1.2, 0.9, 1] } }),
  }),
}

const rake: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#e8d0a0', glow: 1.1, height: 1.6, width: 1.2, lean: 1.2 },
  keys: ({ shapes: [{ shape }], note }) => {
    if (shape === 'circle') return {
      ready: together(claw(1, 1.55, 0.1, 1.15), claw(-1, -0.15, 0.2), stalks(-0.3), { root: { turn: [-0.15, 0.25, 0.28], shift: [0, 0.4, 0] }, tower: { turn: [0, 0, -0.18] }, legs: { turn: [0, 0, -0.12] } }),
      strike: together(claw(1, -0.35, -0.35, 1.25), claw(-1, 0.35, 0.3), stalks(0.3), { root: { turn: [0.22, -0.2, -0.12], shift: [0, -0.35, 0.8] }, tower: { turn: [0.14, 0, 0.1] } }),
    }
    const way = note % 2 ? 1 : -1
    return {
      ready: together(claw(1, -0.2, 0.7, 1.25), claw(-1, 0.6, 0.2), stalks(0.1), { root: { turn: [0.1, 0.55, 0], shift: [-way * 0.9, -0.2, 0] }, legs: { stretch: [0.75, 1.15, 1] } }),
      strike: together(claw(1, -0.38, -0.75, 1.35), claw(-1, 0.25, 0.5), stalks(0.3), { root: { turn: [0.2, -0.55, -0.14], shift: [way * 0.9, -0.35, 0.5], stretch: [1.1, 0.94, 1] }, tower: { turn: [0, 0, 0.16] }, legs: { stretch: [1.3, 0.85, 1] } }),
    }
  },
}

const sidle: Motion = {
  swing: 0.08,
  recover: 0.5,
  faces: 'start',
  impact: { colour: '#e8d0a0', glow: 1, height: 1.4, width: 1.1, lean: 0.9 },
  keys: ({ aside, side }) => {
    const yaw = aside - (side * Math.PI) / 2
    return {
      ready: together(claw(side, 0.7, -0.5), claw(-side, 0.2, -0.5), stalks(-0.1), { root: { turn: [0, yaw, side * -0.2], shift: [0, -0.35, 0], stretch: [0.85, 0.95, 1] }, legs: { stretch: [0.65, 1.2, 1] } }),
      strike: together(claw(side, 0.1, 0.5, 1.2), claw(-side, -0.1, 0.2), stalks(0.2), { root: { turn: [0, yaw, side * 0.16], stretch: [1.35, 0.88, 1] }, tower: { turn: [0, 0, side * -0.18] }, legs: { stretch: [1.4, 0.8, 1] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    clawLeft: { at: [-1.5, 1.5, 1] },
    clawRight: { at: [1.5, 1.5, 1] },
    legs: { at: [0, 1.5, 0.4] },
    eyes: { at: [0, 1.9, 1.7] },
    tower: { at: [0, 2, -0.9] },
    towerTop: { at: [0, 4, -0.9], on: 'tower' },
  },
  motions: { clawSlam, doubleClaw, rake, sidle },
  impact: { colour: '#ffc2a0', glow: 1.4, height: 2, width: 1 },
  stride: (beat) => ({
    legs: { turn: [0, wave(beat, 1) * 0.12, wave(beat, 1) * 0.08], shift: [0, Math.abs(wave(beat, 1)) * 0.18, 0] },
    clawLeft: { turn: [wave(beat, 2) * 0.18, 0, 0] },
    clawRight: { turn: [-wave(beat, 2) * 0.18, 0, 0] },
  }),
  sway: (beat) => ({
    eyes: { turn: [0, wave(beat, 4) * 0.25, wave(beat, 2) * 0.07] },
    tower: { turn: [0, 0, wave(beat, 4) * 0.04] },
  }),
  turning: {
    stagger: (beat) => together(claws(-0.3, 0.6), stalks(0.6), { root: { turn: [0.15, 0, wave(beat, 0.5) * 0.1] }, tower: { turn: [0, 0, wave(beat, 1) * 0.16] }, towerTop: { turn: [0, wave(beat, 0.5) * 0.25, wave(beat, 0.5) * 0.22], shift: [0, 0.4, 0] } }),
    snap: together(claws(1.3, 0.7), stalks(-0.4, 1.5), { root: { turn: [-0.3, 0, 0], shift: [0, 0.6, 0], stretch: [1.15, 0.9, 1.15] }, legs: { stretch: [1.3, 0.85, 1.1] } }),
  },
  turned: { tower: { turn: [-0.06, 0, 0.14] }, eyes: { stretch: [1.35, 1.15, 1] } },
  sheds: { towerTop: { throw: [-7, 7, -3], spin: [-1.6, 0.4, 1.9], rests: 1.1 } },
}
