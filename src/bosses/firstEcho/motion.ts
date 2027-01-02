import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const legs = (left: number, right: number): Keys => ({ legLeft: { turn: [left, 0, 0] }, legRight: { turn: [right, 0, 0] } })
const arms = (blade: number, shield: number, out = 0): Keys => ({ bladeArm: { turn: [blade, 0, -out] }, shieldArm: { turn: [shield, 0, out] } })

const stride: Motion['keys'] = ({ side }) => ({
  ready: together(arms(1.2, -0.5, 0.25), legs(-0.5, 0.5), { root: { turn: [0.3, side * -0.25, 0], shift: [0, -0.5, 0], stretch: [1.08, 0.86, 1.08] }, head: { turn: [-0.25, 0, 0] }, cloak: { turn: [0.5, 0, 0] }, weapons: { turn: [-0.35, 0, 0], stretch: [0.75, 0.9, 1] } }),
  strike: together(arms(-1.6, 0.8, 0.5), legs(side * -1.05, side * 1.05), { root: { turn: [0.6, side * 0.2, 0], shift: [0, -0.4, 0], stretch: [0.9, 0.95, 1.2] }, head: { turn: [-0.5, 0, 0] }, cloak: { turn: [0.8, 0, side * 0.15], stretch: [0.8, 1.15, 1] }, weapons: { turn: [0.25, 0, side * 0.3] } }),
})

const blades: Motion['keys'] = ({ side }) => ({
  ready: together(arms(-0.4, -0.4, 1.6), legs(0.1, -0.1), { root: { turn: [-0.25, 0, 0], shift: [0, 0.6, 0] }, weapons: { stretch: [1.45, 1.3, 1], shift: [0, 0.3, -0.6], turn: [-0.3, 0, side * -0.5], glow: 0.2 }, cloak: { stretch: [1.15, 1, 1] } }),
  strike: together(arms(-1.5, -1.5, -0.2), legs(-0.5, 0.4), { root: { turn: [0.35, 0, 0], shift: [0, -0.3, 0.9] }, weapons: { turn: [1.15, 0, side * 0.5], shift: [0, -0.2, 1.4], stretch: [1.25, 1.1, 1], glow: 0.3 }, head: { turn: [0.2, 0, 0] }, cloak: { turn: [0.6, 0, 0] } }),
})

const slam: Motion['keys'] = ({ side }) => ({
  ready: together(arms(0.4, -2.6, 0.3), legs(0.2, -0.2), { root: { turn: [-0.3, side * 0.35, 0], stretch: [0.95, 1.1, 0.95], shift: [0, 0.7, 0] }, head: { turn: [-0.35, 0, 0] }, weapons: { shift: [0, 0.6, 0] }, cloak: { turn: [-0.15, 0, 0] } }),
  strike: together(arms(0.9, -0.75, 0.5), legs(-0.6, 0.6), { shieldArm: { turn: [-0.75, 0, -0.2], stretch: [1.35, 1.35, 1.35], glow: 0.3 }, root: { turn: [0.55, side * -0.25, 0], stretch: [1.18, 0.78, 1.18], shift: [0, -0.5, 0.5] }, weapons: { turn: [0.5, 0, 0] }, cloak: { turn: [0.9, 0, 0] } }),
})

const yourOwnPath: Motion = { swing: 0.07, recover: 0.5, keys: stride, impact: { height: 0.6, width: 0.5, lean: 0.8 } }

const everyBlade: Motion = { swing: 0.09, keys: blades, impact: { height: 3.4, width: 0.7, lean: 0.8 } }

const whereYouWere: Motion = { swing: 0.1, hop: 0.8, keys: slam, impact: { height: 0.8, width: 1.2, lean: 0.4 } }

const everything: Motion = {
  swing: 0.08,
  keys: (moment) => (moment.shapes[0].effect === 'dash' ? stride : moment.shapes[0].effect === 'beam' ? blades : slam)(moment),
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 4.2, 0] },
    bladeArm: { at: [-1.1, 3.8, 0] },
    shieldArm: { at: [1.1, 3.8, 0] },
    legLeft: { at: [-0.35, 2.15, 0] },
    legRight: { at: [0.35, 2.15, 0] },
    weapons: { at: [0, 3.9, -0.9] },
    cloak: { at: [0, 4, -0.6] },
  },
  motions: { yourOwnPath, everyBlade, whereYouWere, everything },
  impact: { colour: '#c8d0ff', glow: 1.8, height: 2, width: 0.8 },
  stride: (beat, isTurned) => together(legs(wave(beat, 2) * (isTurned ? 0.8 : 0.4), -wave(beat, 2) * (isTurned ? 0.8 : 0.4)), arms(-wave(beat, 2) * 0.35, wave(beat, 2) * 0.35), { cloak: { turn: [isTurned ? 0.7 : 0.25, 0, 0] }, root: { turn: [isTurned ? 0.22 : 0, 0, 0] } }),
  sway: (beat) => ({
    cloak: { turn: [Math.abs(wave(beat, 4)) * 0.08, 0, wave(beat, 2) * 0.07] },
    weapons: { shift: [0, wave(beat, 4) * 0.2, 0] },
    head: { turn: [0, wave(beat, 8) * 0.12, 0] },
  }),
  turning: {
    stagger: (beat) => together(arms(-2.2, -2.2, -0.35), legs(0.15, -0.15), { root: { turn: [0.35, wave(beat, 1) * 0.2, wave(beat, 0.5) * 0.08], shift: [0, -0.4, 0], stretch: [1.05, 0.9, 1.05] }, head: { turn: [0.5, 0, wave(beat, 0.5) * 0.2] }, weapons: { shift: [wave(beat, 0.25) * 0.25, 0.5, -0.3], glow: 1.5 } }),
    snap: together(arms(-0.5, -0.5, 1.9), legs(0, 0), { root: { turn: [-0.35, 0, 0], stretch: [1.18, 1.1, 1.18] }, head: { turn: [-0.5, 0, 0], glow: 1 }, cloak: { stretch: [1.5, 1, 1] } }),
  },
  turned: { head: { glow: 0.5 }, cloak: { stretch: [1.15, 1.1, 1] }, bladeArm: { turn: [-0.35, 0, -0.2], stretch: [1.15, 1.15, 1.15] }, shieldArm: { turn: [-0.35, 0, 0.2], stretch: [1.15, 1.15, 1.15] } },
  sheds: { weapons: { throw: [0, 6, -6], spin: [-1.9, 0.3, 0.2], rests: 0.4 } },
}
