import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const neck = (bend: number, turn = 0, rise = 0): Keys => ({ neck: { turn: [bend, turn, 0], shift: [0, rise, 0] } })
const head = (nod: number, jaw = 0): Keys => ({ head: { turn: [nod, 0, 0] }, jaw: { turn: [jaw, 0, 0] } })
const hood = (wide: number, tall = 1): Keys => ({ hood: { stretch: [wide, tall, 1] } })

const fans: Motion = {
  swing: 0.1,
  impact: { height: 4, width: 0.7, lean: 0.9 },
  keys: ({ side }) => ({
    ready: together(neck(-0.35, side * 0.5), head(0.15), hood(1.35, 1.1), { root: { turn: [0, side * 0.15, 0] } }),
    strike: together(neck(0.5, side * -0.2), head(-0.25, 0.7), hood(1.15), { root: { turn: [0.08, side * -0.1, 0], shift: [0, 0, 1] } }),
  }),
}

const venom: Motion = {
  swing: 0.09,
  impact: { colour: '#80ffd0', height: 2.4, width: 1, lean: 1 },
  keys: ({ side }) => ({
    ready: together(neck(-0.2, 0, 0.6), head(-0.7), hood(0.85, 1.1), { root: { shift: [0, 0.8, 0] } }),
    strike: together(neck(0.35, side * 0.25), head(0.35, 0.85), hood(1.25), { root: { stretch: [1.08, 0.9, 1.08] }, collar: { shift: [0, 0.5, 0] } }),
  }),
}

const crownBurst: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { colour: '#fff0a0', height: 5, width: 0.6, lean: 0.4 },
  keys: ({ isTurned, shapes: [mark], side }) => {
    if (!isTurned) {
      return {
        ready: together(neck(0.25), head(0.65), hood(1.1), { crest: { glow: 2, stretch: [1.2, 1.2, 1.2] }, hornLeft: { glow: 0.7 }, hornRight: { glow: 0.7 }, root: { stretch: [1.05, 0.92, 1.05] } }),
        strike: together(neck(-0.2, 0, 0.5), head(-0.5, 0.5), hood(1.4, 1.15), eachSide('horn', (way) => ({ turn: [0, 0, way * -0.35], stretch: [1.25, 1.25, 1.25], glow: 1.4 })), { crest: { glow: 2.5, stretch: [1.5, 1.5, 1.5] }, root: { shift: [0, 1, 0], stretch: [1, 1.08, 1] } }),
      }
    }
    if (mark.shape === 'circle') {
      return {
        ready: together(neck(-0.25, side * -0.4, 0.4), head(-0.5), hood(1.5)),
        strike: together(neck(0.3, side * 0.3), head(0.4, 0.8), hood(1.2), { collar: { shift: [0, 0.8, 0] } }),
      }
    }
    return {
      ready: together(neck(-0.65, 0, 0.5), head(0.5), hood(1.6, 1.15), { root: { shift: [0, 0, -1] } }),
      strike: together(neck(0.7, 0, -0.3), head(-0.65, 1), hood(1.1), { neck: { stretch: [1, 1.08, 1.08] }, root: { turn: [0.1, 0, 0], shift: [0, -0.3, 0.8] } }),
    }
  },
}

const backRises: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#3cdc9c', height: 3, width: 1, lean: 0.4 },
  keys: ({ side }) => ({
    ready: together(neck(0.15, 0, -2), head(0.3), hood(0.35, 0.8), { collar: { shift: [0, -0.1, 0], stretch: [0.9, 1, 0.9] }, root: { shift: [0, -0.4, 0] } }),
    strike: together(neck(-0.1, side * 0.15, -0.9), head(-0.25, 0.4), hood(1.5, 1.15), { collar: { shift: [0, 1.5, 0], turn: [0, side * 0.5, 0], stretch: [1.2, 1.3, 1.2], glow: 0.9 } }),
  }),
}

export const rig: Rig = {
  joints: {
    collar: { at: [0, 0.45, 0] },
    neck: { at: [0, 0.6, -0.9] },
    hood: { at: [0, 5, -1.2], on: 'neck' },
    head: { at: [0, 6, 0.4], on: 'neck' },
    jaw: { at: [0, 5.3, 0.6], on: 'head' },
    hornLeft: { at: [-0.9, 7, 0.4], on: 'head' },
    hornRight: { at: [0.9, 7, 0.4], on: 'head' },
    crest: { at: [0, 6.9, 0.3], on: 'head' },
  },
  motions: { fans, venom, crownBurst, backRises },
  impact: { colour: '#80ffd0', glow: 1.4, height: 3, width: 0.8, lean: 0.4 },
  sway: (beat, isTurned) => ({
    neck: { turn: [wave(beat, 4) * 0.06, wave(beat, 8) * (isTurned ? 0.24 : 0.12), wave(beat, 4) * 0.08] },
    head: { turn: [0, -wave(beat, 8) * 0.1, -wave(beat, 4) * 0.08] },
    jaw: { turn: [0.08 + wave(beat, 2) * 0.08, 0, 0] },
    collar: { turn: [0, beat * 0.08, 0] },
  }),
  turning: {
    stagger: (beat) => together(neck(-0.3, wave(beat, 2) * 0.5), head(wave(beat, 0.5) * 0.25, 0.8), hood(1.3), { hornLeft: { turn: [0, 0, wave(beat, 0.25) * 0.15], glow: 1.5 }, hornRight: { turn: [0, 0, -wave(beat, 0.25) * 0.15], glow: 1.5 }, crest: { glow: 2 } }),
    snap: together(neck(0.6, 0, -0.5), head(0.4, 0.3), hood(1.7, 1.2), { collar: { shift: [0, 1.2, 0] } }),
  },
  turned: { hood: { stretch: [1.35, 1.1, 1] }, jaw: { turn: [0.25, 0, 0] } },
  sheds: { hornLeft: { throw: [-7, 6, 1], spin: [1, 2, 3], rests: 0.4 }, hornRight: { throw: [7, 6, 1], spin: [1, -2, -3], rests: 0.4 }, crest: { throw: [1, 8, 5], spin: [3.5, 0, 0.5], rests: 0.4 } },
}
