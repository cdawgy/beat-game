import { eachSide, gone, together, wave, type Keys, type Key, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const legs = (key: (side: 1 | -1, end: 1 | -1) => Key): Keys => Object.assign({}, eachSide('legFront', (side) => key(side, 1)), eachSide('legBack', (side) => key(side, -1)))
const fullTurn = Math.PI * 2

const pulledIn = together(legs((side, end) => ({ shift: [side * -1.4, 0.4, end * -0.8], stretch: gone.stretch })), { neck: { shift: [0, 0, -1.6], stretch: gone.stretch }, head: { stretch: gone.stretch }, tail: gone })

const rollingHill: Motion = {
  swing: 0.2,
  recover: 0.6,
  impact: { colour: '#c8a850', height: 1.6, width: 1.2, lean: 0.8 },
  keys: ({ note, isLast }) => ({
    ready: together(pulledIn, { root: { shift: [0, -0.9, 0], turn: [0.16, note * fullTurn, note % 2 ? -0.16 : 0.16], stretch: [1, 1.05, 1] }, village: { turn: [0, 0, 0.06], glow: 0.7 } }),
    strike: together(pulledIn, { root: { shift: [0, isLast ? -1.1 : -0.6, 0], turn: [isLast ? 0 : -0.12, (note + 1) * fullTurn, 0], stretch: isLast ? [1.3, 0.65, 1.3] : [1.08, 0.92, 1.08] }, village: { shift: [0, isLast ? 0.9 : 0.2, 0] } }),
  }),
}

const oneDrop: Motion = {
  swing: 0.1,
  impact: { height: 2.2, width: 1.4, lean: 0.9 },
  keys: ({ isLast, side }) => ({
    ready: together(legs((way) => ({ stretch: [1, 1.5, 1], turn: [0, 0, way * -0.25] })), { root: { shift: [0, isLast ? 1.9 : 1.2, 0], turn: [-0.08, 0, side * 0.1] }, village: { shift: [0, isLast ? 0.9 : 0.5, 0] }, neck: { turn: [-0.3, 0, 0] }, head: { turn: [-0.2, 0, 0] } }),
    strike: together(legs((way) => ({ stretch: [1.2, 0.7, 1.2], turn: [0, 0, way * 0.2] })), { root: { shift: [0, -0.7, 0], stretch: isLast ? [1.2, 0.75, 1.2] : [1.08, 0.9, 1.08] }, village: { shift: [0, isLast ? 1.8 : 0.9, 0], turn: [0, 0, side * -0.1] }, neck: { turn: [0.25, 0, 0] } }),
  }),
}

const villageSmoke: Motion = {
  swing: 0.1,
  impact: { colour: '#d0dcd0', height: 3.2, width: 0.9 },
  keys: ({ side }) => ({
    ready: together(legs(() => ({})), { neck: { shift: [0, 0.3, -1.6], turn: [-0.35, side * 0.25, 0] }, head: { shift: [0, 0.3, -1], turn: [0.25, 0, 0] }, village: { turn: [-0.08, 0, 0], glow: 1.2 }, root: { turn: [-0.1, 0, 0] } }),
    strike: together({ neck: { shift: [0, -0.2, 1.4], turn: [0.1, side * -0.2, 0], stretch: [1, 1, 1.2] }, head: { shift: [0, 0, 1.6], turn: [-0.55, 0, 0], stretch: [1.25, 1.3, 1.15], glow: 1.4 }, village: { turn: [0.12, 0, 0], shift: [0, 0.4, 0], glow: 0.6 }, root: { turn: [0.1, 0, 0] } }),
  }),
}

const slowCharge: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { colour: '#c8b068', height: 1.5, width: 0.9, lean: 0.9 },
  keys: ({ side, isLast }) => ({
    ready: together(eachSide('legFront', (way) => ({ turn: [way === side ? -1 : 0.5, 0, 0], shift: [0, way === side ? 0.8 : 0, 0] })), { root: { turn: [0.14, 0, side * 0.06], shift: [0, 0, -0.8] }, neck: { turn: [0.5, 0, 0] }, head: { turn: [0.25, 0, 0], glow: 1 } }),
    strike: isLast
      ? together(legs(() => ({ turn: [1.1, 0, 0] })), { root: { turn: [0.16, 0, 0], stretch: [0.95, 0.9, 1.15] }, neck: { turn: [0.2, 0, 0], shift: [0, 0, 1.2] }, head: { shift: [0, 0, 0.6], glow: 1.5 }, tail: { turn: [0.5, 0, 0] } })
      : together(eachSide('legFront', (way) => ({ turn: [way === side ? 0.6 : 0, 0, 0] })), { root: { turn: [0.25, 0, 0], shift: [0, -0.4, 0.3], stretch: [1.08, 0.9, 1] }, neck: { turn: [0.65, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    neck: { at: [0, 2.2, 2.7] },
    head: { at: [0, 2.9, 5.5], on: 'neck' },
    legFrontLeft: { at: [-2.3, 1.9, 1.5] },
    legFrontRight: { at: [2.3, 1.9, 1.5] },
    legBackLeft: { at: [-2.3, 1.9, -1.72] },
    legBackRight: { at: [2.3, 1.9, -1.72] },
    tail: { at: [0, 2, -3.7] },
    village: { at: [0, 3.9, -0.3] },
  },
  motions: { rollingHill, oneDrop, villageSmoke, slowCharge },
  impact: { colour: '#6fe08a', glow: 1.3, height: 2, width: 1 },
  stride: (beat) => legs((side, end) => ({ turn: [wave(beat, 2) * 0.4 * side * end, 0, 0] })),
  sway: (beat, isTurned) => ({
    neck: { turn: [wave(beat, 4) * 0.08, wave(beat, 4, 1) * 0.16, 0] },
    head: { turn: [wave(beat, 2) * (isTurned ? 0.16 : 0.08), 0, 0] },
    tail: { turn: [0, wave(beat, 2) * 0.25, 0] },
  }),
  turning: {
    stagger: (beat) => together(legs((side) => ({ turn: [0, 0, side * 0.2] })), { root: { shift: [0, -0.4, 0], turn: [0, 0, wave(beat, 1) * 0.16] }, neck: { turn: [0.5, 0, 0] }, village: { shift: [wave(beat, 0.5) * 0.25, 0.3, wave(beat, 0.25) * 0.15], turn: [wave(beat, 0.5) * 0.1, 0, wave(beat, 1) * 0.12], glow: 1.2 } }),
    snap: together(legs((side) => ({ stretch: [1, 1.4, 1], turn: [0, 0, side * -0.25] })), { root: { shift: [0, 1.2, 0], turn: [-0.4, 0, 0] }, neck: { turn: [-0.5, 0, 0] }, head: { turn: [-0.4, 0, 0], stretch: [1.2, 1.2, 1.2], glow: 1.5 } }),
  },
  turned: { head: { glow: 0.6 }, neck: { stretch: [1.1, 1.1, 1.1] } },
  sheds: { village: { throw: [0, 5, -10], spin: [0, 0, 0], rests: 0.4 } },
}
