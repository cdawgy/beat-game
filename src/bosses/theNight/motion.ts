import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const cloak = (lift: number, fold = 0, wide = 1, tall = 1): Keys => eachSide('cloak', (side) => ({ turn: [0, side * -fold, side * lift], stretch: [wide, tall, 1] }))
const skirt = (wide: number, tall: number, sway = 0): Keys => ({ skirt: { stretch: [wide, tall, wide], turn: [sway, 0, 0] } })

const lastLights: Motion = {
  swing: 0.12,
  recover: 0.8,
  faces: 'nothing',
  impact: { colour: '#5a48a8', glow: 1.3, height: 2.4, width: 1 },
  keys: ({ note, notes, isLast }) => {
    const through = note / Math.max(1, notes - 1)
    return {
      ready: together(cloak(0.7 - through * 0.8, through * 0.45, 1.75 - through * 0.4, 1.35 - through * 0.2), { root: { shift: [0, 1.4 - through, 0] }, hood: { turn: [-0.25, 0, 0] }, eye: { glow: through }, crown: { turn: [0, note * 0.45, 0], glow: 0.6 } }),
      strike: together(isLast ? cloak(-0.5, 1.9, 1.25, 1.1) : cloak(0.25 - through * 0.9, 0.2 + through * 0.5, 1.5 - through * 0.3), { root: { shift: [0, isLast ? -0.7 : 0.5 - through, 0], stretch: isLast ? [1.2, 0.85, 1.2] : [1, 1, 1] }, hood: { turn: [isLast ? 0.5 : 0.2, 0, 0] }, eye: { glow: 0.5 + through }, crown: { turn: [0, note * 0.45 + 0.4, 0], stretch: isLast ? [1.5, 1, 1.5] : [1, 1, 1] } }),
    }
  },
}

const dragonsRiver: Motion = {
  swing: 0.12,
  impact: { colour: '#ff8a3c', glow: 1.5, height: 3, width: 0.9 },
  keys: ({ note }) => ({
    ready: together(cloak(note % 2 ? 0.75 : 0.95, -0.2, 1.55, 0.85), { root: { turn: [-0.28, 0, 0], shift: [0, 1.5, 0] }, hood: { turn: [-0.2, 0, 0] } }),
    strike: together(cloak(-0.6, 0.65, 1.55, 0.85), { root: { turn: [0.3, 0, 0], shift: [0, -0.2, 0] }, hood: { turn: [0.25, 0, 0] } }),
  }),
}

const tideKingsSurf: Motion = {
  swing: 0.14,
  recover: 0.6,
  impact: { colour: '#5ad8e8', glow: 1.3, height: 2.2, width: 1 },
  keys: ({ side }) => ({
    ready: together(skirt(0.75, 1.15, -0.3), cloak(0.4, -0.35), { root: { turn: [-0.2, side * 0.35, side * 0.12], shift: [0, 1.6, -0.6] } }),
    strike: together(skirt(2.3, 0.65, 0.3), cloak(-0.35, 0.6, 1.2), { root: { turn: [0.25, side * -0.35, side * -0.14], shift: [0, -0.5, 0.8] }, hood: { turn: [0.15, 0, 0] } }),
  }),
}

const serpentsFan: Motion = {
  swing: 0.09,
  impact: { colour: '#7ae87a', glow: 1.3, height: 2.6, width: 0.6 },
  keys: ({ side }) => ({
    ready: together(cloak(0.15, -0.5, 1.15), { hood: { turn: [-0.55, side * 0.6, side * 0.3], shift: [side * -0.6, 0.6, -1], stretch: [1.35, 1.05, 1] }, eye: { glow: 0.8 }, root: { turn: [-0.15, side * 0.2, 0] } }),
    strike: together(cloak(-0.15, 0.7), { hood: { turn: [0.6, side * -0.2, side * -0.1], shift: [side * 0.3, -0.8, 2], stretch: [1.25, 0.95, 1.2] }, eye: { glow: 1.5 }, root: { turn: [0.35, side * -0.1, 0] } }),
  }),
}

const starKingsCrown: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'nothing',
  impact: { colour: '#fff0a0', glow: 1.8, height: 3.4, width: 0.5 },
  keys: ({ note, side }) => ({
    ready: together(cloak(0.55, 0.9), { crown: { turn: [0, note * 0.9, 0], shift: [0, 1.4, 0], stretch: [0.85, 1, 0.85], glow: 0.8 }, root: { turn: [-0.12, side * 0.15, 0], shift: [0, 0.4, 0] }, hood: { turn: [-0.3, 0, 0] } }),
    strike: together(cloak(0.15, -0.35, 1.2), { crown: { turn: [0, (note + 1) * 0.9, 0], shift: [0, -0.4, 0], stretch: [1.6, 1.3, 1.6], glow: 2 }, root: { turn: [0.15, side * -0.15, 0] }, hood: { turn: [0.15, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    hood: { at: [0, 5.2, -0.2] },
    eye: { at: [0, 5.55, 0.82], on: 'hood' },
    crown: { at: [0, 7.6, -0.4] },
    cloakLeft: { at: [-0.8, 5, -0.4] },
    cloakRight: { at: [0.8, 5, -0.4] },
    skirt: { at: [0, 4.2, -0.2] },
  },
  motions: { dragonsRiver, tideKingsSurf, serpentsFan, starKingsCrown, lastLights },
  impact: { colour: '#c0b0ff', glow: 0.8, height: 2.6, width: 0.8 },
  sway: (beat, isTurned) => together(cloak(wave(beat, 4) * 0.08, wave(beat, 4, 1) * 0.07), {
    crown: { turn: [0, isTurned ? 0 : beat * 0.12, 0], shift: [0, wave(beat, 4, 1) * 0.15, 0] },
    skirt: { turn: [wave(beat, 4) * 0.06, 0, wave(beat, 2) * 0.03] },
    hood: { turn: [wave(beat, 8) * 0.05, wave(beat, 4) * (isTurned ? 0.22 : 0.08), 0] },
  }),
  turning: {
    stagger: (beat) => together(cloak(-0.2, 1.4), { root: { turn: [0.25, 0, wave(beat, 0.5) * 0.08], shift: [0, -0.6, 0] }, hood: { turn: [0.45 + wave(beat, 0.5) * 0.1, wave(beat, 1) * 0.3, 0] }, eye: { stretch: [1, 1 + beat * 0.3, 1], glow: wave(beat, 0.5) }, crown: { shift: [0, wave(beat, 0.25) * 0.3, 0], turn: [wave(beat, 0.5) * 0.2, 0, wave(beat, 1) * 0.2] } }),
    snap: together(cloak(0.75, -0.25, 1.4, 1.2), { root: { turn: [-0.2, 0, 0], shift: [0, 1.8, 0] }, hood: { turn: [-0.35, 0, 0] }, eye: { stretch: [1.15, 3, 1], glow: -0.5 } }),
  },
  turned: { eye: { stretch: [1.15, 2.4, 1], glow: -0.4 } },
  sheds: { crown: { throw: [5, 5, 1.5], spin: [1.4, 0.8, 1], rests: 0.4 } },
}
