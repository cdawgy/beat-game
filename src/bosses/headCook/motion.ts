import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const ladleArm = (lift: number, out = 0, tip = 0): Keys => ({ armLeft: { turn: [lift, 0, -out] }, ladle: { turn: [tip, 0, 0] } })
const panArm = (lift: number, out = 0, tip = 0): Keys => ({ armRight: { turn: [lift, 0, out] }, pan: { turn: [tip, 0, 0] } })
const wrapped = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))

const stir: Motion = {
  swing: 0.16,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.4 },
  keys: ({ note, attack: { aim } }) => {
    const first = wrapped(Math.PI - aim)
    const toward = (notes: number) => first - notes * 1.26
    return {
      ready: together(ladleArm(-0.7, 0.9, 0.3), panArm(0.3, 0.5), { root: { turn: [-0.08, toward(note) + 1, 0.12] }, head: { turn: [0, -0.5, 0] }, cauldron: { turn: [0, 0, 0.14] } }),
      strike: together(ladleArm(-1.15, 0.2, 1.1), panArm(0.5, 0.7), { root: { turn: [0.28, toward(note), -0.1], shift: [0, -0.2, 1] }, head: { turn: [0.2, 0.2, 0] }, cauldron: { turn: [0.16, 0, -0.16] }, ladle: { turn: [1.1, 0, 0], shift: [0, 0, 1.6], stretch: [1.3, 1.3, 1.3] } }),
    }
  },
}

const dumpling: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { colour: '#f4ecd0', glow: 1.1, height: 2, width: 1.1, lean: 1 },
  keys: ({ note, side, shapes: [{ centre }], attack: { notes } }) => {
    const from = note ? notes[note - 1].shapes[0].centre : null
    const top: Triple = from ? [(from.x + centre.x) / 2, 5.5, (from.z + centre.z) / 2] : [centre.x, 8, centre.z]
    return {
      ready: together(ladleArm(note ? -1.6 : -2.6, 0.2, -0.3), panArm(-0.5, 0.3), { dumpling: note ? { at: top, stretch: [4.2, 4.8, 4.2] } : { shift: [0, 1, 0], stretch: [4.4, 4.4, 4.4] }, root: { turn: [-0.15, 0, side * 0.1], shift: [0, note ? 0.5 : 0, 0] }, head: { turn: [-0.3, 0, side * 0.15] }, cauldron: { shift: [0, note ? 0.2 : 0.8, 0] } }),
      strike: together(ladleArm(note ? -1 : -0.6, 0.3, 0.8), panArm(-0.9, 0.3), { dumpling: { at: [centre.x, 1.1, centre.z], stretch: [6.6, 2.8, 6.6] }, root: { turn: [0.16, 0, side * -0.1], stretch: [1.06, 0.92, 1.06] }, head: { turn: [0.15, 0, side * -0.1] }, cauldron: { shift: [0, -0.2, 0] } }),
    }
  },
}

const serve: Motion = {
  swing: 0.1,
  impact: { colour: '#ff9f6b', glow: 1.4, height: 2, width: 0.9 },
  keys: ({ side }) => ({
    ready: together(panArm(0.5, 0.3, -0.6), ladleArm(-1.2, 0.2), { root: { turn: [-0.15, -0.6, 0] }, head: { turn: [0, 0.5, 0] }, cauldron: { turn: [-0.1, 0, side * 0.1] } }),
    strike: together(panArm(-1.1, -0.1, 0.9), ladleArm(0.4, 0.4), { root: { turn: [0.25, 0.45, 0], shift: [0, 0, 0.9] }, pan: { turn: [0.9, 0, 0], shift: [0, 0.4, 1], glow: 1 }, head: { turn: [0.1, -0.4, 0] }, cauldron: { turn: [0.2, 0, side * -0.1] } }),
  }),
}

const boilOver: Motion = {
  swing: 0.14,
  recover: 0.6,
  hop: 0.6,
  keys: ({ isLast, side }) => ({
    ready: together(ladleArm(-2.3, 0.5), panArm(-2.3, 0.5), { root: { stretch: isLast ? [0.9, 1.15, 0.9] : [1.05, 0.95, 1.05], turn: [-0.1, 0, side * 0.12] }, cauldron: { shift: [0, isLast ? 2.6 : 0.5, 0], turn: [0, 0, side * 0.2], glow: 0.8 } }),
    strike: together(ladleArm(-0.5, 1.2), panArm(-0.5, 1.2), { root: { stretch: isLast ? [1.35, 0.6, 1.35] : [1.05, 0.9, 1.05], turn: [0.1, 0, side * -0.14] }, cauldron: { shift: [0, isLast ? -0.9 : 1.1, 0], turn: [0.3, 0, side * -0.25], stretch: [1.15, 1, 1.15], glow: 1.6 } }),
  }),
}

export const rig: Rig = {
  joints: {
    legLeft: { at: [-1.55, 1.8, -0.1] },
    legRight: { at: [1.55, 1.8, -0.1] },
    armLeft: { at: [-3, 5, -0.1] },
    armRight: { at: [3, 5, -0.1] },
    ladle: { at: [-3.75, 3.4, 2.4], on: 'armLeft' },
    pan: { at: [3.8, 3.1, 2.7], on: 'armRight' },
    head: { at: [0, 5.3, 1.3] },
    cauldron: { at: [0, 7, 0] },
    dumpling: { at: [0.3, 10.6, -0.3] },
  },
  motions: { stir, dumpling, serve, boilOver },
  impact: { colour: '#9affb0', glow: 1.3, height: 2.6, width: 1 },
  stride: (beat, isTurned) => ({
    legLeft: { turn: [wave(beat, 2) * 0.45, 0, 0] },
    legRight: { turn: [-wave(beat, 2) * 0.45, 0, 0] },
    armLeft: { turn: [-wave(beat, 2) * 0.15 - (isTurned ? 0.9 : 0), isTurned ? wave(beat, 2) * 0.4 : 0, 0] },
    armRight: { turn: [wave(beat, 2) * 0.15 - (isTurned ? 0.9 : 0), isTurned ? wave(beat, 2) * 0.4 : 0, 0] },
  }),
  sway: (beat, isTurned) => ({
    cauldron: { turn: [0, 0, wave(beat, 2) * (isTurned ? 0.14 : 0.05)] },
    dumpling: { shift: [0, Math.abs(wave(beat, 2)) * 0.5, 0] },
    head: { turn: [0, wave(beat, 4) * 0.1, 0] },
  }),
  turning: {
    stagger: (beat) => together(ladleArm(-2.4, -0.2), panArm(-2.4, -0.2), { root: { turn: [0.12, 0, wave(beat, 1) * 0.16] }, cauldron: { shift: [0, 0.5, 0.2], turn: [0.1, wave(beat, 0.5) * 0.3, wave(beat, 0.5) * 0.22], glow: 0.8 }, head: { turn: [0.2, 0, 0] } }),
    snap: together(ladleArm(-1, 1.5), panArm(-1, 1.5), { root: { turn: [-0.25, 0.6, 0], stretch: [1.15, 0.85, 1.15] }, head: { turn: [-0.3, 0, 0] } }),
  },
  turned: { cauldron: { shift: [0, -1.75, 1.35], turn: [0.32, 0, 0.1], glow: 0.5 }, dumpling: { shift: [0, -1.6, 1.9] } },
}
