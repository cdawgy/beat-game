import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { bearing } from '../../world/strikeShapes'

const sabre = (lift: number, across = 0, out = 0): Keys => ({ swordArm: { turn: [lift, across, out] } })
const pistol = (lift: number, across = 0, out = 0): Keys => ({ pistolArm: { turn: [lift, across, -out] } })
const legs = (bent: number, peg = bent): Keys => ({ leg: { turn: [bent, 0, 0] }, pegLeg: { turn: [peg, 0, 0] } })
const head = (pitch: number, yaw = 0): Keys => ({ head: { turn: [pitch, yaw, 0] } })
const mast = (pitch: number, roll = 0, wide = 1): Keys => ({ mast: { turn: [pitch, 0, roll], stretch: [wide, 1, 1] } })

const swing: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#c8ffe8', glow: 1.4, height: 2.2, width: 0.9, lean: 0.8 },
  keys: ({ shapes: [cut], isLast, attack: { aim } }) => {
    if (cut.effect === 'slam' && cut.shape === 'circle') return {
      ready: together(sabre(-0.6, 0, 1.6), pistol(-0.3, 0, 0.9), legs(-0.9, 0.1), head(-0.2), { root: { shift: [0, 1.9, 0], turn: [-0.15, 0, 0] } }),
      strike: together(sabre(0.5, -0.4, -0.2), pistol(0.2, 0, 0.6), legs(-0.5, 0), head(0.35), mast(0.2), { root: { shift: [0, -0.35, 0], stretch: [1.2, 0.74, 1.2], turn: [0.1, 0, 0.12] } }),
    }
    const ride = cut.ride!
    const yaw = bearing(ride[0], ride[ride.length - 1]) - aim
    const lean = Math.sign((cut.centre.x - ride[0].x) * Math.cos(aim) - (cut.centre.z - ride[0].z) * Math.sin(aim)) || 1
    return {
      ready: together(sabre(-0.9, -0.3 * lean, 1.9), pistol(-0.2, 0, 1), legs(-0.9, -1.1), head(-0.2, lean * 0.3), mast(0, lean * 0.15), { root: { shift: [0, 1.7, 0], turn: [-0.2, yaw, lean * 0.2] } }),
      strike: together(sabre(0.35, -1.5 * (isLast ? 1 : lean), 0.7), pistol(0.3, 0.6, 0.8), legs(0.7, 0.9), head(0.15, -lean * 0.3), mast(-0.25, -lean * 0.2, 1.25), { root: { shift: [0, 0.4, 0], turn: [0.35, yaw, -lean * 0.55], stretch: [1, 0.95, 1.12] } }),
    }
  },
}

const mortarAndLeap: Motion = {
  swing: 0.1,
  impact: { colour: '#ffd890', glow: 1.5, height: 2.4, width: 1 },
  keys: ({ shapes: [{ effect, centre }], side }) => {
    if (effect === 'leap') return {
      ready: together(sabre(-1.2, 0, 1.4), pistol(-1.2, 0, 1.4), legs(-1.1), mast(-0.2), { root: { shift: [0, 1.9, 0], turn: [-0.2, 0, 0], stretch: [0.92, 1.12, 0.92] } }),
      strike: together(sabre(0.6, -0.5), pistol(0.6, 0.5), legs(0.2, -0.2), mast(0.3), head(0.3), { root: { at: [centre.x, 0, centre.z], shift: [0, -0.3, 0], turn: [0.2, 0, 0], stretch: [1.2, 0.72, 1.2] } }),
    }
    if (effect === 'beam') return {
      ready: together(pistol(-0.2, -0.35, -0.2), sabre(0.4, 0, -0.2), head(0.1, -0.2), { root: { turn: [0, -0.45, -0.1] } }),
      strike: together(pistol(-0.55, 0.05, 0), sabre(0.6, 0, -0.2), head(-0.1), mast(-0.2), { root: { turn: [-0.2, 0.1, -0.1], shift: [0, 0, -0.7] }, pistolArm: { shift: [0, 0.2, 0.7], glow: 0.8 } }),
    }
    return {
      ready: together(pistol(-1.25, 0, 0.35), sabre(0.2, 0, 0.3), head(-0.45, side * 0.2), legs(-0.15, 0.15), { root: { turn: [-0.2, side * -0.25, 0] } }),
      strike: together(pistol(-2.15, 0, 0.35), sabre(0.35, 0, 0.3), head(0.1), mast(-0.25), { root: { turn: [0.1, side * 0.15, 0], stretch: [1.08, 0.9, 1.08] }, pistolArm: { shift: [0, 0.5, 0], glow: 0.8 } }),
    }
  },
}

const flankBroadside: Motion = {
  swing: 0.09,
  faces: 'start',
  keys: ({ shapes: [{ centre }], attack: { aim, target } }) => {
    const way = Math.sign((centre.x - target.x) * Math.cos(aim) - (centre.z - target.z) * Math.sin(aim)) || 1
    return {
      ready: together(sabre(-0.8, way * 0.9, way > 0 ? 1.4 : 1.9), pistol(-0.2, 0, way < 0 ? 0.9 : 0.2), head(-0.15, way * 0.8), mast(0, way * 0.1), { root: { turn: [0, way * 0.45, way * 0.12] } }),
      strike: together(sabre(0.75, way * 1.1, way > 0 ? 0.3 : 0.6), pistol(0.1, 0, way < 0 ? 0.7 : 0.1), head(0.2, way * 0.8), mast(0, -way * 0.18), { root: { turn: [0.18, way * 0.6, -way * 0.2], stretch: [1.06, 0.92, 1.06] } }),
    }
  },
}

const powderBurst: Motion = {
  swing: 0.1,
  faces: 'nothing',
  impact: { colour: '#ffb060', glow: 1.7, height: 2, width: 0.7 },
  keys: ({ note, side }) => ({
    ready: together(sabre(0.7, -0.8, -0.2), pistol(0.7, 0.8, -0.2), head(0.6), mast(0.35, 0, 0.55), legs(-0.2, 0.2), { root: { turn: [0.35, note * 0.29 - side * 0.2, 0], stretch: [0.85, 0.82, 0.85] } }),
    strike: together(sabre(-0.4, 0.6, 1.1), pistol(-0.4, -0.6, 1.1), head(-0.35), mast(-0.3, 0, 1.6), { root: { turn: [-0.15, note * 0.29 + side * 0.2, 0], stretch: [1.18, 1.12, 1.18] } }),
  }),
}

export const rig: Rig = {
  joints: {
    swordArm: { at: [1.3, 4.35, 0] },
    pistolArm: { at: [-1.3, 4.35, 0] },
    pegLeg: { at: [-0.55, 2.2, 0] },
    leg: { at: [0.55, 2.2, 0] },
    head: { at: [0, 4.7, 0.2] },
    mast: { at: [0, 2.5, -1] },
  },
  motions: { swing, mortarAndLeap, flankBroadside, powderBurst },
  impact: { colour: '#90ffd0', glow: 1.5, height: 2.2, width: 0.9 },
  stride: (beat, isTurned) => (isTurned ? { leg: { turn: [-Math.abs(wave(beat, 2)) * 0.5, 0, 0] }, root: { shift: [0, Math.abs(wave(beat, 2)) * 0.6, 0] } } : { leg: { turn: [wave(beat, 2) * 0.45, 0, 0] }, pegLeg: { turn: [-wave(beat, 2) * 0.45, 0, 0] } }),
  sway: (beat) => ({
    mast: { turn: [wave(beat, 4) * 0.04, 0, wave(beat, 4, 1) * 0.06] },
    head: { turn: [0, wave(beat, 8) * 0.2, 0] },
    swordArm: { turn: [wave(beat, 4) * 0.08, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(sabre(wave(beat, 1) * 0.4, 0, 1.2 + wave(beat, 0.5) * 0.3), pistol(wave(beat, 0.5) * 0.3, 0, 1.2), head(-0.2, wave(beat, 0.5) * 0.4), mast(0, wave(beat, 1) * 0.12), { pegLeg: { turn: [wave(beat, 0.25) * 0.25, 0, -0.35] }, root: { turn: [0, 0, 0.18 + wave(beat, 1) * 0.08] } }),
    snap: together(sabre(-0.6, 0, 1.9), pistol(-0.6, 0, 1.9), head(-0.5), legs(-0.6, 0), { root: { shift: [0, 1.4, 0], turn: [-0.3, 0, -0.25] } }),
  },
  turned: { swordArm: { turn: [0.35, 0, -0.35], shift: [0, -0.7, 0] }, leg: { turn: [0, 0, -0.22] }, root: { turn: [0.04, 0, -0.2], shift: [0, -0.15, 0] }, head: { turn: [0.08, 0, 0.18] } },
  sheds: { pegLeg: { throw: [-7, 6, 2], spin: [2, 0.5, 3], rests: 0.35 } },
}
