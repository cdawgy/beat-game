import { eachSide, together, wave, type Key, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const wings = (lift: number, sweep = 0, late = 0.6): Keys => together(eachSide('forewing', (side) => ({ turn: [0, side * sweep, side * lift] })), eachSide('hindwing', (side) => ({ turn: [0, side * sweep * -0.7, side * lift * late] })))
const shut: Key = { stretch: [1.1, 1, 0.14] }
const wide: Key = { stretch: [1.35, 1.2, 1.35], glow: 0.5 }
const eyes = (key: Key): Keys => together(eachSide('foreeye', () => key), eachSide('hindeye', () => key))
const spiralling = (way: 1 | -1): Motion => ({
  swing: 0.12,
  hop: 0.8,
  keys: ({ side, note }) => ({
    ready: together(wings(0.95, 0.15), eachSide('antenna', () => ({ turn: [-0.5, 0, 0] })), { root: { turn: [-0.15, way * (note * 0.5 - 0.4), side * 0.2], shift: [0, 0.8, 0] }, abdomen: { turn: [0.5, 0, 0] } }),
    strike: together(wings(-0.45, -0.1), eachSide('antenna', (each) => ({ turn: [0.4, each * 0.3, 0] })), { root: { turn: [0.12, way * (note * 0.5 + 0.35), side * -0.2], shift: [0, -0.2, 0] }, abdomen: { turn: [-0.45, side * 0.3, 0] } }),
  }),
})

const moonlight: Motion = {
  swing: 0.14,
  recover: 0.7,
  faces: 'start',
  impact: { colour: '#3a1a7c', glow: 1.1, height: 3.4, width: 1.4, lean: 0.3 },
  keys: ({ side }) => ({
    ready: together(wings(0.7, 0.45, 0.9), eachSide('forewing', () => ({ stretch: [1.35, 1, 1.35] })), eachSide('hindwing', () => ({ stretch: [1.35, 1, 1.35] })), { root: { turn: [-0.5, 0, side * 0.08], shift: [0, 3.4, 0] }, abdomen: { turn: [0.3, 0, 0] }, legs: { stretch: [1, 0.6, 1] } }),
    strike: together(wings(-0.3, 0.25, 1), eachSide('forewing', () => ({ stretch: [1.55, 1, 1.45], glow: 0.35 })), eachSide('hindwing', () => ({ stretch: [1.5, 1, 1.5], glow: 0.35 })), { root: { turn: [-0.15, 0, side * -0.08], shift: [0, 2, 0] }, abdomen: { turn: [-0.3, 0, 0] } }),
  }),
}

const sweep: Motion = {
  swing: 0.09,
  keys: ({ side, shapes: [{ shape }] }) => ({
    ready: shape === 'line' ? together(wings(0.6, -0.5), { root: { turn: [-0.35, 0, side * 0.3], shift: [0, 1, -1.8] }, abdomen: { turn: [0.4, 0, 0] } }) : together(wings(1.1), { root: { turn: [-0.3, 0, 0], shift: [0, 1.6, 0] }, abdomen: { turn: [-0.3, 0, 0] } }),
    strike: shape === 'line' ? together(wings(0.15, -0.95), { root: { turn: [0.3, 0, side * -0.35], stretch: [0.9, 0.9, 1.3] }, abdomen: { turn: [-0.2, 0, 0] } }) : together(wings(-0.6), { root: { turn: [0.15, 0, 0], shift: [0, -0.3, 0] }, abdomen: { turn: [0.5, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    forewingLeft: { at: [-0.6, 3.2, 0.3] },
    forewingRight: { at: [0.6, 3.2, 0.3] },
    hindwingLeft: { at: [-0.6, 3, -0.4] },
    hindwingRight: { at: [0.6, 3, -0.4] },
    foreeyeLeft: { at: [-5.6, 4.75, 1.8], on: 'forewingLeft' },
    foreeyeRight: { at: [5.6, 4.75, 1.8], on: 'forewingRight' },
    hindeyeLeft: { at: [-3.6, 3.85, -2.7], on: 'hindwingLeft' },
    hindeyeRight: { at: [3.6, 3.85, -2.7], on: 'hindwingRight' },
    antennaLeft: { at: [-0.4, 4.5, 2.1] },
    antennaRight: { at: [0.4, 4.5, 2.1] },
    abdomen: { at: [0, 3, -0.8] },
    legs: { at: [0, 2.6, -0.3] },
  },
  motions: { spiral: spiralling(1), moonlight, sweep, twinSpiral: spiralling(-1) },
  impact: { colour: '#8afff0', glow: 1.3, height: 1.8, width: 0.6, lean: 0.6 },
  sway: (beat, isTurned) => ({
    ...eyes(isTurned ? wide : shut),
    abdomen: { turn: [wave(beat, 2) * 0.12, wave(beat, 4) * 0.1, 0] },
    legs: { turn: [wave(beat, 2, 0.5) * 0.15, 0, 0] },
    root: { turn: [0, 0, isTurned ? wave(beat, 2) * 0.25 : 0] },
    antennaLeft: { turn: [wave(beat, 4) * 0.1, 0, 0] },
    antennaRight: { turn: [wave(beat, 4, 0.5) * 0.1, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(wings(1.25, 0.2, 1), { root: { turn: [0.2, wave(beat, 0.5) * 0.14, 0], shift: [0, -0.6, 0], stretch: [0.9, 0.9, 0.9] }, abdomen: { turn: [0.6, 0, 0] }, forewingLeft: { turn: [0, -0.2, -1.25 + wave(beat, 0.25) * 0.06] } }),
    snap: together(wings(-0.15, 0.2), { root: { turn: [-0.45, 0, 0], shift: [0, 2.5, 0], stretch: [1.2, 1.2, 1.2] }, abdomen: { turn: [-0.5, 0, 0] } }),
  },
  turned: together(eachSide('forewing', () => ({ glow: 0.2, stretch: [1.1, 1, 1.1] })), eachSide('hindwing', () => ({ glow: 0.2, stretch: [1.1, 1, 1.1] }))),
}
