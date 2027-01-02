import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const head = (pitch: number, yaw = 0, reach = 0, gape = 0): Keys => ({ head: { turn: [pitch, yaw, 0], shift: [0, 0, reach] }, jaw: { turn: [gape, 0, 0] } })
const tail = (yaw: number, lift = 0, curl = yaw): Keys => ({ tail: { turn: [lift, yaw, 0] }, tailTip: { turn: [0, curl, 0] } })
const veil = (lift: number, wide = 1, tall = 1): Keys => ({ veil: { turn: [lift, 0, 0], stretch: [wide, tall, 1] } })

const knot: Motion = {
  swing: 0.14,
  recover: 0.7,
  faces: 'start',
  impact: { colour: '#7cfff0', glow: 1.4, height: 2.4, width: 0.8 },
  keys: ({ note, isLast }) => {
    if (isLast && note) return {
      ready: together(head(-0.3, -0.9, 0, 0.5), tail(1.3, -0.3, 1.5), veil(0.5, 0.8), { root: { turn: [0, Math.PI / 2, 0], shift: [0, 0.9, 0], stretch: [1.2, 1.1, 0.75] } }),
      strike: together(head(0.35, 0, 0.9, 0.7), tail(0, 0.2, 0), veil(-0.4, 0.7), { root: { turn: [0.2, Math.PI / 2, 0], shift: [0, -0.3, 0], stretch: [0.75, 0.8, 1.6] } }),
    }
    const way = note ? -1 : 1
    return {
      ready: together(head(-0.15, -way * 0.9), tail(way * 1.4, -0.2), veil(0.25), { root: { turn: [0, way * -0.4, way * 0.2], shift: [0, 0.6, 0] } }),
      strike: together(head(0.2, way * 0.9, 0.5, 0.4), tail(-way * 1.7, 0.1, -way * 2.4), veil(0, 1.2), { root: { turn: [0, way * 0.9, way * -0.15] } }),
    }
  },
}

const veilMotion: Motion = {
  swing: 0.1,
  impact: { height: 3.4, width: 0.6 },
  keys: ({ side }) => ({
    ready: together(head(-0.5, side * 0.2, -0.4), veil(0.8, 1.1, 1.2), tail(side * 0.5, 0.2), { root: { turn: [-0.35, 0, 0], shift: [0, 0.9, -0.5], stretch: [0.9, 1.15, 0.9] } }),
    strike: together(head(0.35, 0, 1.4, 0.8), veil(-0.35, 0.8), tail(side * -0.4), { root: { turn: [0.3, 0, 0], shift: [0, -0.2, 0.7], stretch: [1, 0.9, 1.2] } }),
  }),
}

const train: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#ffe09a', glow: 1.5, height: 2.8, width: 0.9 },
  keys: ({ side }) => ({
    ready: together(head(0.5, side * 0.3), veil(0.1, 0.4, 0.85), tail(2.1, 0, 2.4), { root: { turn: [0, side * -0.5, 0], shift: [0, -0.2, 0], stretch: [0.8, 0.75, 0.8] } }),
    strike: together(head(-0.25, 0, 0.3, 0.5), veil(0.15, 2, 1.1), tail(-0.3), { root: { turn: [0.12, side * 0.25, 0], shift: [0, 0.6, 0], stretch: [1.15, 1.1, 1] } }),
  }),
}

const vows: Motion = {
  swing: 0.14,
  recover: 0.6,
  keys: ({ shapes: [{ effect, centre }], side, isTurned }) => {
    if (effect === 'leap') return {
      ready: together(head(-0.4, 0, -0.5, 0.9), tail(side * 0.6, -0.5), { root: { turn: [-0.45, 0, 0], shift: [0, 1.9, 0], stretch: [0.9, 1.2, 0.85] } }),
      strike: together(head(0.5, 0, 1.2, 0.9), tail(0, 0.4, 0), { root: { at: [centre.x, 0, centre.z], turn: [0.4, 0, 0], shift: [0, -0.2, 0], stretch: [1.1, 0.75, 1.35] } }),
    }
    const way = effect === 'slam' ? 1 : side
    return {
      ready: together(head(-0.75, 0, -0.2, 0.9), veil(0.4), tail(way * -0.9), { root: { turn: [0, way * -0.8, 0], shift: [0, 0.8, 0], stretch: [0.9, 1.15, 0.9] } }),
      strike: together(head(isTurned ? 0.4 : 0.15, 0, 0.6, 0.6), veil(0.2, 1.5), tail(way * 1.2, 0, way * 1.8), { root: { turn: [0, way * (Math.PI * 2 - 0.8), 0], shift: [0, -0.3, 0], stretch: [1.15, 0.85, 1.15] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 4.6, 0.75] },
    jaw: { at: [0, 4.45, 1.4], on: 'head' },
    veil: { at: [0, 4.9, -0.1] },
    tail: { at: [-1.7, 1.1, -0.5] },
    tailTip: { at: [0.3, 0.45, -3.2], on: 'tail' },
  },
  motions: { knot, veil: veilMotion, train, vows },
  impact: { colour: '#ffd070', glow: 1.5, height: 2.6, width: 0.8 },
  sway: (beat, isTurned) => ({
    head: { turn: [0, wave(beat, 4) * 0.16, wave(beat, 2) * 0.05] },
    veil: { turn: [wave(beat, 2) * 0.07, 0, wave(beat, 4) * 0.05] },
    tail: { turn: [0, wave(beat, isTurned ? 2 : 4) * 0.22, 0] },
    tailTip: { turn: [0, wave(beat, isTurned ? 2 : 4, 0.5) * 0.4, 0] },
  }),
  turning: {
    stagger: (beat) => together(head(0.4 + wave(beat, 0.5) * 0.2, wave(beat, 1) * 0.6, 0, 0.6), veil(wave(beat, 0.5) * 0.3, 1.2), tail(wave(beat, 1) * 0.9), { root: { turn: [0.1, 0, wave(beat, 0.5) * 0.12] }, veil: { shift: [0, 0.35, -0.3], glow: 0.8 } }),
    snap: together(head(-0.7, 0, 0, 1), tail(0.9, -0.4), { root: { turn: [-0.2, 0, 0], shift: [0, 1.2, 0], stretch: [1.15, 1.15, 1.15] } }),
  },
  turned: { jaw: { turn: [0.25, 0, 0] }, head: { shift: [0, -0.15, 0.25] } },
  sheds: { veil: { throw: [2, 5, -6], spin: [-1.3, 0.3, 0.5], rests: 0.5 } },
}
