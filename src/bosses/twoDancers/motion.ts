import { eachSide, together, wave, type Keys, type Moment, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { bearing } from '../../world/strikeShapes'

const sideOn = ({ shapes: [line], note, attack: { target, notes } }: Moment) => {
  const end = line.ride?.[0] ?? target
  const turn = bearing(end, target) - Math.PI / 2 - notes[note].aim
  return Math.atan2(Math.sin(turn), Math.cos(turn))
}

const longStep: Keys = { legs: { turn: [-0.5, 0, 0], stretch: [1.2, 0.8, 1.6] } }

const sword = (lift: number, round: number, reach = 1): Keys => ({ swordArm: { turn: [lift, round, 0], stretch: [reach, reach, reach] }, blade: { glow: reach - 1 } })

const bladeWheel: Motion = {
  swing: 0.1,
  recover: 0.5,
  impact: { colour: '#ff86a8', height: 2, width: 0.5, lean: 0.4 },
  keys: (moment) => {
    const turn = sideOn(moment)
    return {
      ready: together(sword(-0.25, 1.35, 1.45), { root: { turn: [0, turn, 0] }, freeArm: { turn: [0, 0, 0.9] }, head: { turn: [0, 0.9, 0] } }),
      strike: together(sword(0.75, 1.5, 1.9), longStep, { root: { turn: [0.05, turn, -0.14], shift: [0, -0.3, 0] }, freeArm: { turn: [0, -0.6, 0.4] }, head: { turn: [0.1, 0.9, 0] }, sash: { turn: [0.8, 0, 0], stretch: [1.4, 1.3, 1] } }),
    }
  },
}

const bladeRushes: Motion = {
  swing: 0.07,
  recover: 0.4,
  impact: { colour: '#ff86a8', height: 2, width: 0.6, lean: 0.9 },
  keys: () => ({
    ready: together(sword(-0.1, 2.5, 1.2), { root: { turn: [-0.18, -0.7, 0], shift: [0, -0.3, -0.7] }, freeArm: { turn: [-0.6, 0, -0.3] }, legs: { turn: [0.2, 0, 0], stretch: [1.1, 0.8, 1.2] }, head: { turn: [0, 0.6, 0] } }),
    strike: together(sword(0.05, -0.4, 1.8), longStep, { root: { turn: [0.45, 0.25, 0], stretch: [0.9, 0.9, 1.35] }, freeArm: { turn: [0.9, 0, 0.5] }, sash: { turn: [1.1, 0, 0], stretch: [1, 1.8, 1] } }),
  }),
}

const bladeFlourish: Motion = {
  swing: 0.09,
  recover: 0.5,
  impact: { colour: '#fff4dc', height: 3, width: 0.5, lean: 0.4 },
  keys: ({ side }) => ({
    ready: together(sword(-1.35, side * 0.8, 1.4), { root: { turn: [-0.22, side * 0.5, 0], shift: [0, 0.8, 0], stretch: [0.92, 1.14, 0.92] }, freeArm: { turn: [-0.4, 0, -0.5] }, head: { turn: [-0.3, 0, 0] } }),
    strike: together(sword(0.6, side * -1.2, 1.7), longStep, { root: { turn: [0.3, side * -0.6, side * 0.15], shift: [0, -0.3, 0] }, freeArm: { turn: [0.5, 0, 0.9] }, sash: { turn: [0.6, side * 0.8, 0] } }),
  }),
}

const bladeSparks: Motion = {
  swing: 0.08,
  recover: 0.5,
  impact: { colour: '#ffc450', height: 2.4, width: 0.6, lean: 0.9 },
  keys: ({ side }) => ({
    ready: together(sword(-0.9, -2.2, 1.2), { root: { turn: [0, side * -2.2, 0], stretch: [0.85, 0.88, 0.85] }, freeArm: { turn: [0.6, 0.8, 0] }, legs: { stretch: [0.8, 0.85, 1] } }),
    strike: together(sword(0.1, 0.2, 1.9), longStep, { root: { turn: [0.35, side * 0.15, 0], stretch: [1, 0.9, 1.3] }, freeArm: { turn: [0, -0.4, 0.9], stretch: [1.4, 1.4, 1.4] }, head: { glow: 1 }, sash: { turn: [1.1, 0, 0], stretch: [1.4, 1.6, 1] } }),
  }),
}

const capeArms = (lift: number, sweep = 0): Keys => eachSide('arm', (side) => ({ turn: [0, side * sweep, side * lift] }))

const capeWheel: Motion = {
  swing: 0.1,
  recover: 0.5,
  impact: { colour: '#fff4dc', height: 2, width: 0.5, lean: 0.4 },
  keys: (moment) => {
    const turn = sideOn(moment)
    return {
      ready: { root: { turn: [0, turn, 0] }, armRight: { turn: [0, 0, 0.15], stretch: [1.5, 1.2, 1.2] }, armLeft: { turn: [0, 0, 1.1] }, cape: { turn: [0, -1.1, 0], stretch: [1.35, 1.1, 1.2], glow: 0.4 }, head: { turn: [0, 0.9, 0] } },
      strike: together(longStep, { root: { turn: [0.05, turn, 0.14], shift: [0, -0.3, 0] }, armRight: { turn: [0, -0.5, -0.4], stretch: [1.6, 1.2, 1.2] }, armLeft: { turn: [0, 0.7, -0.3] }, cape: { turn: [-0.3, 1.5, 0], stretch: [1.6, 1, 1.4], glow: 0.9 }, skirt: { stretch: [1.35, 0.9, 1.35] }, head: { turn: [0.1, 0.9, 0] } }),
    }
  },
}

const capeRushes: Motion = {
  swing: 0.07,
  recover: 0.4,
  impact: { colour: '#fff4dc', height: 2, width: 0.6, lean: 0.9 },
  keys: () => ({
    ready: together(capeArms(0.3, -1.1), { cape: { turn: [0, 2.6, 0], stretch: [0.9, 1.05, 1.1] }, root: { turn: [-0.16, 0.5, 0], shift: [0, -0.3, -0.6] }, legs: { stretch: [1.1, 0.8, 1.2] } }),
    strike: together(capeArms(0.25, 0.9), longStep, { cape: { turn: [1, 0, 0], shift: [0, 0.3, -0.4], stretch: [1.6, 1.1, 1.2], glow: 0.8 }, root: { turn: [0.4, -0.2, 0], stretch: [0.9, 0.9, 1.3] } }),
  }),
}

const capeFlourish: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { colour: '#ff86a8', height: 2.4, width: 0.6, lean: 0.5 },
  keys: ({ side }) => ({
    ready: together(capeArms(0.9, -0.6), { root: { turn: [0, side * -2.6, 0], shift: [0, 0.8, 0], stretch: [0.9, 1.1, 0.9] }, skirt: { stretch: [0.8, 1.15, 0.8] }, cape: { turn: [0, side * -0.8, 0] } }),
    strike: together(capeArms(-0.1, 0.2), { root: { turn: [0, side * 2.6, 0], shift: [0, -0.4, 0] }, skirt: { stretch: [2, 0.7, 2], glow: 0.9 }, cape: { turn: [1, side * 0.5, 0], stretch: [1.5, 1, 1.3] } }),
  }),
}

const capeSparks: Motion = {
  swing: 0.08,
  recover: 0.5,
  impact: { colour: '#ffc450', height: 2.4, width: 0.6, lean: 0.9 },
  keys: ({ side }) => ({
    ready: together(capeArms(-1, -0.9), { root: { turn: [0, side * 2.2, 0], stretch: [0.85, 0.88, 0.85] }, cape: { turn: [0, side * 2.4, 0], stretch: [0.8, 1, 0.8] }, skirt: { stretch: [0.75, 1.1, 0.75] } }),
    strike: together(capeArms(0.35, 0.3), longStep, { root: { turn: [0.35, side * -0.15, 0], stretch: [1, 0.9, 1.3] }, armLeft: { stretch: [1.4, 1.4, 1.4] }, armRight: { stretch: [1.4, 1.4, 1.4] }, cape: { turn: [1.1, 0, 0], stretch: [1.8, 1.1, 1.4], glow: 1 }, skirt: { stretch: [1.5, 0.85, 1.5] }, head: { glow: 1 } }),
  }),
}

export const bladeRig: Rig = {
  joints: {
    legs: { at: [0, 1.6, 0] },
    head: { at: [0, 3, 0] },
    swordArm: { at: [0.6, 2.75, 0] },
    blade: { at: [1.34, 2.6, 0.9], on: 'swordArm' },
    freeArm: { at: [-0.6, 2.75, 0] },
    sash: { at: [0, 1.7, -0.3] },
  },
  motions: { rushes: bladeRushes, flourish: bladeFlourish, rushAndSparks: bladeSparks, wheel: bladeWheel },
  impact: { colour: '#ff86a8', glow: 1.3, height: 2, width: 0.6, lean: 0.7 },
  stride: (beat) => ({ legs: { turn: [wave(beat, 2) * 0.16, 0, 0] }, swordArm: { turn: [wave(beat, 2) * 0.15, 0, 0] } }),
  sway: (beat) => ({
    sash: { turn: [0.2 + wave(beat, 2) * 0.18, wave(beat, 4) * 0.2, 0] },
    head: { turn: [0, wave(beat, 4) * 0.12, 0] },
    freeArm: { turn: [wave(beat, 2) * 0.1, 0, wave(beat, 4) * 0.12] },
  }),
  turning: {
    stagger: (beat) => together(sword(-1.3, 0.2), { root: { turn: [0.2, wave(beat, 1) * 0.3, wave(beat, 0.5) * 0.1], stretch: [0.9, 0.9, 0.9] }, blade: { turn: [wave(beat, 0.25) * 0.2, wave(beat, 0.25) * 0.2, 0], glow: 2 }, head: { turn: [-0.3, 0, 0] } }),
    snap: together(sword(0.8, 0.6), { root: { turn: [0.4, -0.6, 0], shift: [0, 0.6, 0] }, freeArm: { turn: [0, 0, 1.2] }, head: { turn: [0.4, 0, 0] } }),
  },
  turned: { head: { turn: [0.12, 0, 0] }, freeArm: { turn: [1.2, 0, 0.5] } },
  sheds: { blade: { throw: [5, 6, 3], spin: [3, 2, 5], rests: 0.25 } },
}

export const capeRig: Rig = {
  joints: {
    legs: { at: [0, 1.6, 0] },
    head: { at: [0, 3, 0] },
    armLeft: { at: [-0.6, 2.8, 0] },
    armRight: { at: [0.6, 2.8, 0] },
    cape: { at: [0, 2.9, -0.45] },
    skirt: { at: [0, 2.1, 0] },
  },
  motions: { rushes: capeRushes, flourish: capeFlourish, rushAndSparks: capeSparks, wheel: capeWheel },
  impact: { colour: '#fff4dc', glow: 1.3, height: 2, width: 0.6, lean: 0.7 },
  stride: (beat) => ({ legs: { turn: [-wave(beat, 2) * 0.16, 0, 0] }, skirt: { turn: [0, 0, wave(beat, 2) * 0.1] } }),
  sway: (beat) => ({
    cape: { turn: [0.12 + wave(beat, 2) * 0.16, wave(beat, 4) * 0.14, 0] },
    armLeft: { turn: [0, 0, wave(beat, 2) * 0.16] },
    armRight: { turn: [0, 0, -wave(beat, 2) * 0.16] },
  }),
  turning: {
    stagger: (beat) => together(capeArms(-0.7, -1.2), { root: { turn: [0.25, wave(beat, 1) * 0.4, 0], stretch: [0.9, 0.9, 0.9] }, cape: { turn: [wave(beat, 0.5) * 0.4, 0, wave(beat, 0.5, 0.2) * 0.25], glow: 0.8 }, head: { turn: [0.4, 0, 0] } }),
    snap: together(capeArms(0.9, 0.3), { root: { turn: [-0.3, 1.2, 0], shift: [0, 0.6, 0] }, skirt: { stretch: [1.6, 0.8, 1.6] }, head: { turn: [-0.4, 0, 0] } }),
  },
  turned: { armLeft: { turn: [0, 0, 0.6] }, armRight: { turn: [0, 0, -0.6] } },
  sheds: { cape: { throw: [-4, 5, -4], spin: [-2.3, 0.6, 0.3], rests: 1.3 } },
}
