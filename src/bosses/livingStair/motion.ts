import { together, wave, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const fall: Motion = {
  swing: 0.16,
  impact: { height: 2.2, width: 1.5 },
  keys: ({ side }) => ({
    ready: { root: { turn: [-0.1, 0, 0] }, neck: { turn: [-0.55, side * 0.15, 0], shift: [0, 1.6, -1.2], stretch: [1, 1.2, 1] }, head: { turn: [-0.4, 0, 0] }, evenSteps: { shift: [0, 0.5, 0] }, tail: { turn: [0, side * 0.25, 0] } },
    strike: { root: { turn: [0.16, 0, 0], shift: [0, 0, 1.5] }, neck: { turn: [0.85, 0, 0], shift: [0, -0.5, 1.6], stretch: [1, 1.15, 1] }, head: { turn: [0.25, 0, 0] }, oddSteps: { shift: [0, 0.7, 0] }, tail: { turn: [-0.35, 0, 0] } },
  }),
}

const treads: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'start',
  impact: { height: 2.6, width: 1.9, lean: 0.5 },
  keys: ({ isFirst }) => {
    const raised = { shift: [0, 3.6, 0] as [number, number, number], glow: 0.7 }
    const fallen = { shift: [0, -0.55, 0] as [number, number, number], stretch: [1.25, 0.8, 1.25] as [number, number, number] }
    return {
      ready: together({ evenSteps: isFirst ? raised : fallen, oddSteps: isFirst ? { shift: [0, 1.4, 0] } : raised }, { neck: { turn: [-0.3, isFirst ? 0.3 : -0.3, 0], shift: [0, 1.4, 0] }, head: { turn: [0.5, 0, 0] }, tail: { shift: [0, 1.5, 0], turn: [-0.15, 0, 0] }, rubble: { shift: [0, 2.5, 0], turn: [0, 1, 0] } }),
      strike: together({ evenSteps: isFirst ? fallen : { shift: [0, 0.3, 0] }, oddSteps: isFirst ? raised : fallen }, { neck: { turn: [0.3, isFirst ? -0.25 : 0.25, 0], shift: [0, -0.6, 0.4] }, head: { turn: [-0.3, 0, 0] }, tail: { shift: [0, -0.1, 0] }, rubble: { shift: [0, -0.2, 0] } }),
    }
  },
}

const lash: Motion = {
  swing: 0.12,
  keys: ({ isLast, side }) => ({
    ready: isLast
      ? { root: { turn: [-0.08, 0.7, 0], shift: [0, 0, -2] }, neck: { turn: [-0.3, -0.8, 0], shift: [0, 0.6, -2] }, head: { turn: [-0.3, 0.2, 0] }, tail: { turn: [0, 0.5, 0] } }
      : { neck: { turn: [-0.2, side * 0.7, side * 0.25], shift: [0, 1, 0] }, head: { turn: [0, side * 0.3, 0] }, rubble: { shift: [0, 3.5, 0], turn: [0, 2, 0] }, tail: { turn: [0, side * -0.3, 0] } },
    strike: isLast
      ? { root: { turn: [0.05, -0.35, 0], stretch: [0.85, 0.9, 1.35] }, neck: { turn: [0.6, 0.3, 0], shift: [0.5, -1, 2.4] }, head: { turn: [-0.5, 0, 0] }, tail: { turn: [0, -0.5, 0] } }
      : { neck: { turn: [0.4, side * -0.6, side * -0.2], shift: [0, -0.4, 0.8] }, head: { turn: [0.2, side * -0.3, 0] }, rubble: { shift: [0, -0.2, 0], turn: [0, 2, 0] }, tail: { turn: [0, side * 0.35, 0] } },
  }),
}

export const rig: Rig = {
  joints: {
    tail: { at: [1.9, 0.8, -3.1] },
    evenSteps: { at: [0.5, 0.8, -0.4] },
    oddSteps: { at: [0.5, 0.8, -0.4] },
    neck: { at: [-3.6, 1.5, 0.2] },
    head: { at: [0, 8, 5], on: 'neck' },
    rubble: { at: [0, 0.3, 0] },
  },
  motions: { fall, treads, lash },
  impact: { colour: '#b8a4a0', glow: 1, height: 1.8, width: 1.2 },
  sway: (beat, isTurned) => ({
    neck: { turn: [wave(beat, 4) * 0.05, wave(beat, 4, 1) * 0.14, 0] },
    head: { turn: [wave(beat, 4, 0.5) * 0.08, 0, 0] },
    evenSteps: { shift: [0, Math.max(0, wave(beat, 2)) * (isTurned ? 0.7 : 0.35), 0] },
    oddSteps: { shift: [0, Math.max(0, -wave(beat, 2)) * (isTurned ? 0.7 : 0.35), 0] },
    tail: { turn: [0, wave(beat, 4) * 0.1, 0] },
    rubble: { turn: [0, beat * 0.12, 0], shift: [0, 0.3 + wave(beat, 4) * 0.25, 0] },
  }),
  turning: {
    stagger: (beat) => ({ neck: { turn: [0.5, wave(beat, 1) * 0.2, 0], shift: [0, -0.6, 0] }, head: { turn: [0.5, 0, 0] }, tail: { turn: [wave(beat, 0.5) * 0.12, wave(beat, 0.25) * 0.08, 0], shift: [wave(beat, 0.25) * 0.15, 0.4, -0.6], glow: 1 } }),
    snap: { root: { shift: [0, 0, 2] }, neck: { turn: [-0.7, 0, 0], shift: [0, 2, 0] }, head: { turn: [-0.6, 0, 0] } },
  },
  turned: { evenSteps: { glow: 0.35 }, oddSteps: { glow: 0.35 } },
  sheds: { tail: { throw: [11, 9, -7], spin: [0.6, 0.8, 0.3] } },
}
