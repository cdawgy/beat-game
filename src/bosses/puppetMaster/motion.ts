import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const eighthTurn = Math.PI / 4
const puppets = (lift: number, tip: number, inward = 0): Keys => eachSide('puppet', (side) => ({ shift: [-side * inward, lift, 0], turn: [tip, 0, side * tip * 0.5] }))
const strung = (isTurned: boolean, keys: Keys) => (isTurned ? {} : keys)

const controlBar: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { height: 5, width: 0.5, lean: 0.05 },
  keys: ({ note, isTurned }) => {
    const bars = (turn: number, height: number, ahead: number, glow: number): Keys => eachSide('hand', (side) => ({ shift: [-side * 1.75, height + (side > 0 ? 0.15 : 0), ahead], turn: [0, turn + (side > 0 ? Math.PI / 2 : 0), 0], stretch: [1.35, 1.35, 1.35], glow }))
    return {
      ready: together(bars((note - 1) * eighthTurn, 3.1, -1.2, 0.3), eachSide('arm', (side) => ({ turn: [-1.15, side * -0.75, 0], stretch: [1.3, 1.3, 1.3] })), strung(isTurned, puppets(1.4, -0.15, 0.4)), { head: { turn: [-0.35, 0, 0] } }),
      strike: together(bars(note * eighthTurn, -1.2, 0.5, 1), eachSide('arm', (side) => ({ turn: [0.05, side * -0.65, 0], stretch: [1.1, 1.1, 1.1] })), strung(isTurned, puppets(-0.1, 0.45, 0.2)), { head: { turn: [0.35, 0, 0] }, root: { turn: [0.14, 0, 0] } }),
    }
  },
}

const steps: Motion = {
  swing: 0.09,
  keys: ({ note, side, isTurned }) => ({
    ready: together({ handLeft: { shift: [0.3, 2.2, -0.2], turn: [-0.7, 0, side * 0.25] }, armLeft: { turn: [-0.75, 0.2, -0.3] }, handRight: { shift: [0, -0.4, -0.4] }, root: { turn: [-0.06, 0.22, 0] }, head: { turn: [0, -0.2, 0] } }, strung(isTurned, puppets(0.6, side * 0.3))),
    strike: together({ handLeft: { shift: [0.4 + note * 0.25, -1.7, 0.4 + note * 0.7], turn: [0.8, side * 0.3, side * -0.3], stretch: [1.3, 1.3, 1.3], glow: 0.8 }, armLeft: { turn: [0.25, 0.3, 0.2] }, root: { turn: [0.12, -0.18, 0] }, head: { turn: [0.2, 0.15, 0] } }, strung(isTurned, puppets(0, side * -0.35))),
  }),
}

const wideRow: Motion = {
  swing: 0.12,
  recover: 0.6,
  keys: ({ isTurned }) => (isTurned ? {
    ready: together(eachSide('hand', (side) => ({ shift: [side * 1.2, 2.6, -0.8], turn: [-1, 0, 0], stretch: [2.2, 2.2, 2.2], glow: 0.4 })), eachSide('arm', (side) => ({ turn: [-1, side * 0.1, side * 0.5], stretch: [1.3, 1.3, 1.3] })), { root: { turn: [-0.18, 0, 0], shift: [0, 0.6, 0] } }),
    strike: together(eachSide('hand', (side) => ({ shift: [side * 1.5, -4, 0.9], turn: [0.25, 0, 0], stretch: [2.8, 1.8, 2.8], glow: 0.9 })), eachSide('arm', (side) => ({ turn: [0.45, side * 0.1, side * -0.2], stretch: [1.4, 1.4, 1.4] })), { root: { turn: [0.28, 0, 0], shift: [0, -0.3, 0.4] } }),
  } : {
    ready: together(eachSide('hand', (side) => ({ shift: [side * 1.8, 1.4, -0.6], turn: [-0.8, 0, side * 0.4], stretch: [1.2, 1.2, 1.2] })), eachSide('arm', (side) => ({ turn: [-0.4, side * 0.3, side * 0.5], stretch: [1.25, 1.25, 1.25] })), puppets(0.7, 0, -0.5), { root: { turn: [-0.14, 0, 0] } }),
    strike: together(eachSide('hand', (side) => ({ shift: [side * 1.4, -3, 0.9], turn: [0.35, 0, 0], stretch: [1.6, 0.9, 1.6], glow: 0.7 })), eachSide('arm', (side) => ({ turn: [0.4, side * 0.2, side * -0.1], stretch: [1.25, 1.25, 1.25] })), puppets(-0.1, 0.5, -0.3), { root: { turn: [0.22, 0, 0] }, head: { turn: [0.2, 0, 0] } }),
  }),
}

const lying = { shift: [0, 0.05, -1.5] as [number, number, number], turn: [1.45, 0, 0] as [number, number, number] }

export const rig: Rig = {
  joints: {
    stage: { at: [0, 0.5, 1.5] },
    head: { at: [0, 4.9, -0.3] },
    armLeft: { at: [-0.55, 4.5, -0.3] },
    armRight: { at: [0.55, 4.5, -0.3] },
    handLeft: { at: [-2, 5.4, 1.8] },
    handRight: { at: [2, 5.4, 1.8] },
    puppetLeft: { at: [-1.15, 1.2, 2.35] },
    puppetRight: { at: [1.15, 1.2, 2.35] },
    threadLeft: { at: [-1.5, 4, 2.1], on: 'puppetLeft' },
    threadRight: { at: [1.5, 4, 2.1], on: 'puppetRight' },
  },
  motions: { steps, wideRow, controlBar },
  impact: { colour: '#ffdc6a', glow: 1.4, height: 2.6, width: 0.7, lean: 0.2 },
  sway: (beat, isTurned) => ({
    handLeft: { shift: [0, wave(beat, 2) * 0.18, 0], turn: [0, 0, wave(beat, 4) * 0.08] },
    handRight: { shift: [0, wave(beat, 2, 1) * 0.18, 0], turn: [0, 0, wave(beat, 4, 2) * 0.08] },
    ...(isTurned ? {} : { puppetLeft: { shift: [0, Math.abs(wave(beat, 2)) * 0.3, 0], turn: [0, 0, wave(beat, 2) * 0.15] }, puppetRight: { shift: [0, Math.abs(wave(beat, 2, 0.5)) * 0.3, 0], turn: [0, 0, wave(beat, 2, 1) * 0.15] } }),
    head: { turn: [0, wave(beat, 8) * 0.18, wave(beat, 4) * 0.06] },
  }),
  turning: {
    stagger: (beat) => together(eachSide('hand', (side) => ({ shift: [side * 0.6, 1.8 + wave(beat, 0.5) * 0.35, -0.3], turn: [-0.6, 0, side * wave(beat, 0.5) * 0.4] })), eachSide('arm', (side) => ({ turn: [-0.7, 0, side * 0.3] })), puppets(1.2, 0.5), { head: { turn: [-0.4, 0, 0] }, root: { turn: [0, 0, wave(beat, 1) * 0.08] } }),
    snap: together(eachSide('hand', (side) => ({ shift: [side * 2.2, 1.2, 0], stretch: [1.6, 1.6, 1.6], glow: 1 })), eachSide('arm', (side) => ({ turn: [-0.6, 0, side * 0.9] })), { root: { turn: [-0.22, 0, 0], stretch: [1.1, 1.1, 1.1] }, head: { turn: [-0.5, 0, 0] } }),
  },
  turned: { puppetLeft: lying, puppetRight: lying, handLeft: { stretch: [1.25, 1.25, 1.25] }, handRight: { stretch: [1.25, 1.25, 1.25] } },
  sheds: { threadLeft: { throw: [-2.5, 2, 1], spin: [1.2, 0, 1.4], rests: 0.1 }, threadRight: { throw: [2.5, 2, 1], spin: [1.2, 0, -1.4], rests: 0.1 } },
}
