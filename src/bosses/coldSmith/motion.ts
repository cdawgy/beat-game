import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const hammer = (lift: number, out = 0, round = 0): Keys => ({ hammerArm: { turn: [lift, round, out] } })
const claw = (lift: number, out = 0, back = 0): Keys => ({ clawArm: { turn: [lift, 0, -out], shift: [0, 0, -back] } })
const pumped = (wide: number, tall: number, glow = 0): Keys => ({ bellows: { stretch: [wide, tall, 1.02], glow } })

const forging: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ffb45a', glow: 1.7, height: 2.6, width: 1 },
  keys: ({ note, isLast }) =>
    isLast
      ? {
          ready: together(hammer(-0.35, 0.1), claw(-0.5), pumped(1.25, 1.2, 0.6), { root: { turn: [0.3, 0, 0], shift: [0, -0.35, 0] }, head: { turn: [0.3, 0, 0] } }),
          strike: together(hammer(-2.7, 0.35), claw(-2.5, 0.35), pumped(1.6, 0.5, 1.4), { root: { turn: [-0.22, 0, 0], stretch: [0.95, 1.1, 0.95], shift: [0, 0.6, 0] }, head: { turn: [-0.4, 0, 0] }, chimneys: { stretch: [1.1, 1.35, 1.1], glow: 1.5 } }),
        }
      : {
          ready: together(hammer(-2.85, 0.15), claw(-1.15, 0, note * 0.35), pumped(1.08, 1.12), { root: { turn: [-0.16, 0.18, 0], shift: [0, 0, -note * 0.2] }, head: { turn: [-0.2, 0, 0] } }),
          strike: together(hammer(-0.22, -0.05), claw(-0.9, 0, note * 0.45 + 0.2), pumped(1.2, 0.8, 0.5), { root: { turn: [0.26, -0.08, 0], shift: [0, -0.3, -note * 0.2] }, head: { turn: [0.25, 0, 0], glow: 0.5 } }),
        },
}

const anvil: Motion = {
  swing: 0.12,
  impact: { height: 3, width: 1.2 },
  keys: ({ isLast }) => ({
    ready: together(hammer(isLast ? -3 : -2.6, 0.2), claw(isLast ? -2.4 : -0.5, 0.5), pumped(1.1, 1.15), { root: { turn: [isLast ? -0.3 : -0.16, 0, 0], shift: [0, isLast ? 1.1 : 0.2, 0] }, head: { turn: [-0.3, 0, 0] } }),
    strike: together(hammer(-0.15), claw(isLast ? -0.2 : 0.4, 0.4), pumped(isLast ? 1.5 : 1.25, isLast ? 0.6 : 0.8, isLast ? 1 : 0.3), { root: { turn: [0.3, 0, 0], shift: [0, -0.35, 0.5], stretch: isLast ? [1.18, 0.84, 1.18] : [1, 1, 1] }, head: { turn: [0.2, 0, 0] } }),
  }),
}

const sparks: Motion = {
  swing: 0.1,
  faces: 'nothing',
  impact: { colour: '#ffd98a', glow: 1.9, height: 2, width: 0.6, lean: 0.9 },
  keys: ({ side }) => ({
    ready: together(hammer(-1.3, 1.45, 0.3), claw(-0.6, 0.9), pumped(1.15, 1.15), { root: { turn: [-0.14, side * 0.25, 0], stretch: [0.95, 1.08, 0.95] }, head: { turn: [-0.15, 0.35, 0] } }),
    strike: together(hammer(-0.95, -0.1, -0.85), claw(-0.3, 1.25), pumped(1.35, 0.75, 1.5), { root: { turn: [0.08, -side * 0.35, 0], stretch: [1.14, 0.9, 1.14] }, head: { turn: [0.4, 0, 0], glow: 0.8 }, chimneys: { glow: 1.5 } }),
  }),
}

const bellows: Motion = {
  swing: 0.12,
  recover: 0.6,
  impact: { colour: '#ffb45a', glow: 1.8, height: 3.4, width: 1.3, lean: 0.6 },
  keys: ({ note, notes, isLast }) => {
    const filled = (note + 1) / notes
    return {
      ready: together(hammer(-0.8, 0.9), claw(-0.8, 0.9), pumped(1.15 + filled * 0.35, 1.2 + filled * 0.5, filled), { root: { turn: [-0.1 - filled * 0.25, 0, 0], shift: [0, filled * 0.6, -filled * 0.6], stretch: [1, 1 + filled * 0.08, 1] }, head: { turn: [-0.2 - filled * 0.3, 0, 0] }, chimneys: { stretch: [1, 1 + filled * 0.3, 1], glow: filled } }),
      strike: together(hammer(-0.3, 1.3), claw(-0.3, 1.3), pumped(isLast ? 1.75 : 1.5, 0.45, isLast ? 2 : 1), { root: { turn: [isLast ? 0.42 : 0.18, 0, 0], shift: [0, -0.35, isLast ? 0.8 : 0.2], stretch: isLast ? [1.14, 0.86, 1.14] : [1.06, 0.94, 1.06] }, head: { turn: [0.25, 0, 0], glow: 1 }, chimneys: { glow: 1.8 } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    hammerArm: { at: [2.45, 6.1, 0] },
    hammerHead: { at: [3.8, 1.6, 2.5], on: 'hammerArm' },
    clawArm: { at: [-2.3, 6, 0] },
    bellows: { at: [0, 3.9, 0.2] },
    head: { at: [0, 6.9, 0.15] },
    chimneys: { at: [0, 6.3, -1.7] },
  },
  motions: { forging, anvil, sparks, bellows },
  impact: { colour: '#6affea', glow: 1.5, height: 2.6, width: 1.1 },
  stride: (beat) => ({
    ...hammer(wave(beat, 2) * 0.16),
    ...claw(-wave(beat, 2) * 0.3),
    root: { turn: [0, wave(beat, 2) * 0.1, wave(beat, 2) * 0.06] },
  }),
  sway: (beat, isTurned) => ({
    ...pumped(1 + wave(beat, 2) * (isTurned ? 0.08 : 0.03), 1 + wave(beat, 2) * (isTurned ? 0.14 : 0.05)),
    chimneys: { glow: Math.max(0, wave(beat, 1)) * 0.5 },
    head: { turn: [0, wave(beat, 8) * 0.18, 0] },
  }),
  turning: {
    stagger: (beat) => together(hammer(-2.5 + wave(beat, 0.5) * 0.25, 0.3), claw(-1.6, 0.6), pumped(1.3 + wave(beat, 0.5) * 0.2, 1.2, 1.2), { hammerHead: { turn: [0, wave(beat, 0.25) * 0.25, 0], glow: 1.2 }, root: { turn: [0, 0, wave(beat, 1) * 0.08] }, head: { turn: [0.1, wave(beat, 0.5) * 0.2, 0] } }),
    snap: together(hammer(-2.2, 1), claw(-1.4, 1), pumped(1.5, 1.3, 2), { root: { turn: [-0.25, -0.35, 0], shift: [0, 0.5, 0] }, head: { turn: [-0.4, -0.4, 0] }, chimneys: { stretch: [1.2, 1.4, 1.2], glow: 2 } }),
  },
  turned: { bellows: { stretch: [1.4, 1.15, 1.02], glow: 0.9 }, head: { glow: 0.4 } },
  sheds: { hammerHead: { throw: [5, 8, 3], spin: [2.4, 1, 3], rests: 0.8 } },
}
