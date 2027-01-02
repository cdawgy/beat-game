import { eachSide, gone, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const arms = (lift: number, sweep = 0, size = 1): Keys => eachSide('arm', (side) => ({ turn: [0, side * sweep, side * lift], stretch: [size, size, size] }))
const legs = (bend: number): Keys => eachSide('leg', () => ({ turn: [bend, 0, 0] }))
const head = (nod: number, turn = 0, glow = 0): Keys => ({ head: { turn: [nod, turn, 0], glow } })
const cloud = (spread: number, rise = 0, glow = 0): Keys => ({ clinging: { stretch: [spread, spread, spread], shift: [0, rise, 0], glow } })

const plague: Motion = {
  swing: 0.09,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ffe07a', glow: 1.4, height: 2.2, width: 0.8, lean: 0.5 },
  keys: ({ note, isLast }) => {
    const wider = Math.min(note, 3)
    if (isLast) return {
      ready: together(arms(0.5, -0.5, 1.4), cloud(2.1, 1.2, 0.3), head(-0.4), { root: { shift: [0, 1.5, 0] } }),
      strike: together(arms(0.1, 1.5, 1.3), cloud(0.75, -0.2, 0.5), head(0.35), legs(-0.3), { root: { shift: [0, -0.4, 0], turn: [0.14, 0, 0] } }),
    }
    return {
      ready: together(arms(0.85, -0.2, 1.1), cloud(1.15 + wider * 0.12, 1, 0.15), head(-0.3), { root: { shift: [0, 0.3 + wider * 0.25, 0] } }),
      strike: together(arms(0.15 + wider * 0.1, -0.5 - wider * 0.2, 1.2 + wider * 0.15), cloud(1.5 + wider * 0.3, 0.6, 0.3), head(0.15), { root: { shift: [0, -0.2, 0], stretch: [1 + wider * 0.05, 0.94, 1] } }),
    }
  },
}

const swarmLine: Motion = {
  swing: 0.1,
  recover: 0.6,
  keys: ({ side, note }) => ({
    ready: together({ armRight: { turn: [-0.2, -0.9, 0.5], stretch: [1.4, 1.4, 1.4] }, armLeft: { turn: [0, 0.2, -0.2] } }, cloud(1.2, 0.4), head(0, -0.3), { root: { turn: [0, -0.4 - note * 0.08, 0] } }),
    strike: together({ armRight: { turn: [-0.2, 1.5, 0.3], stretch: [1.4, 1.4, 1.4] }, armLeft: { turn: [0, -0.6, -0.5] } }, cloud(1.45, 0.2, 0.25), head(0.1, 0.4), { root: { turn: [0.1, 0.5, side * 0.06], shift: [0, -0.2, 0.5] } }),
  }),
}

const scatter: Motion = {
  swing: 0.09,
  faces: 'nothing',
  impact: { colour: '#c8a050', height: 2.6, width: 0.7 },
  keys: ({ side }) => {
    const leg = side > 0 ? 'legRight' : 'legLeft'
    return {
      ready: together(cloud(1.6, 0.5, 0.15), arms(0.4, 0.2), head(0, side * 0.5), { [leg]: { turn: [-0.9, 0, 0], shift: [0, 0.5, 0.3] }, root: { turn: [0, 0, side * 0.16], shift: [0, 0.4, 0] } }),
      strike: together(cloud(2.4, -0.4, 0.3), arms(-0.2, -0.4), head(0.2), { [leg]: { turn: [0.1, 0, 0] }, root: { turn: [0.06, 0, -side * 0.08], shift: [0, -0.3, 0], stretch: [1.08, 0.9, 1.08] } }),
    }
  },
}

const bow: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#5fe8d8', glow: 1.4, height: 2, width: 0.9 },
  keys: ({ side }) => ({
    ready: together(arms(0.1, -0.2), head(-0.35), { root: { turn: [-0.16, side * 0.15, 0], shift: [0, 0.7, 0] }, throne: { turn: [0.16, 0, 0] } }),
    strike: together(arms(0.75, 1.3, 1.4), head(0.45, 0, 0.6), cloud(1.3, 0.6), { root: { turn: [0.55, side * -0.1, 0], shift: [0, -0.2, 0.8] }, throne: { turn: [-0.55, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    throne: { at: [0, 0, -0.9] },
    armLeft: { at: [-1.85, 5.25, -0.4] },
    armRight: { at: [1.85, 5.25, -0.4] },
    legLeft: { at: [-0.6, 2.3, -0.5] },
    legRight: { at: [0.6, 2.3, -0.5] },
    head: { at: [0, 5.6, -0.35] },
    crown: { at: [0, 6.95, -0.35], on: 'head' },
    clinging: { at: [0, 4.2, 0] },
  },
  motions: { plague, swarmLine, scatter, bow },
  impact: { colour: '#ffe07a', glow: 1.3, height: 2, width: 0.9 },
  stride: (beat) => ({
    root: { shift: [0, Math.abs(wave(beat, 2)) * 0.25, 0], turn: [0, 0, wave(beat, 4) * 0.05] },
    armLeft: { turn: [wave(beat, 4) * 0.15, 0, 0] },
    armRight: { turn: [-wave(beat, 4) * 0.15, 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    clinging: { stretch: [1 + wave(beat, 1) * 0.04, 1 + wave(beat, 1, 0.25) * 0.04, 1 + wave(beat, 1, 0.5) * 0.04], turn: [0, wave(beat, 8) * 0.1, 0] },
    head: { turn: [0, wave(beat, 4) * 0.12, isTurned ? wave(beat, 2) * 0.12 : 0] },
  }),
  turning: {
    stagger: (beat) => together(arms(0.7 + wave(beat, 0.5) * 0.3, 0.3), head(-0.25, wave(beat, 0.5) * 0.4), cloud(1.7 + wave(beat, 0.25) * 0.25, wave(beat, 1) * 0.5, 0.3), { root: { turn: [0, 0, wave(beat, 0.5) * 0.14] } }),
    snap: together(arms(1.1, -0.4, 1.3), head(-0.55), { root: { shift: [0, 1.6, 0], stretch: [1.1, 1.05, 1.1] }, crown: { shift: [0, 0.8, 0] } }),
  },
  turned: { clinging: gone, head: { turn: [0.25, 0, 0] }, armLeft: { turn: [0, 0, 0.25] }, armRight: { turn: [0, 0, -0.25] } },
  sheds: { crown: { throw: [6, 8, 3], spin: [2, 1, 3] } },
}
