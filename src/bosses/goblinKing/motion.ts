import { eachSide, sided, together, wave, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const pounce: Motion = {
  swing: 0.3,
  hop: 8,
  impact: { height: 2 },
  keys: ({ shapes: [{ centre }] }) => ({
    ready: together(
      { root: { stretch: [1.16, 0.68, 1.16], turn: [0.3, 0, 0] }, head: { turn: [-0.35, 0, 0] }, cape: { turn: [0.25, 0, 0] }, armRight: { turn: [0.9, 0, 0.3] }, armLeft: { turn: [0.9, 0, -0.3] } },
    ),
    strike: together(
      { root: { at: [centre.x, 0, centre.z], stretch: [1.3, 0.62, 1.3], turn: [0.1, 0, 0] }, head: { turn: [0.3, 0, 0] }, cape: { turn: [1.3, 0, 0], stretch: [1.15, 1, 1.2] }, armRight: { turn: [-1.7, 0, 0.5] }, armLeft: { turn: [-1.5, 0, -0.7] } },
      eachSide('leg', (side) => ({ turn: [0, 0, side * 0.5] })),
    ),
  }),
}

const mace: Motion = {
  swing: 0.24,
  recover: 0.55,
  faces: 'start',
  impact: { height: 1.5, lean: 0.9 },
  keys: ({ isFirst }) => ({
    ready: {
      root: { turn: [-0.1, isFirst ? -0.75 : 2.95, isFirst ? 0.12 : -0.05] },
      armRight: { turn: [-0.9, 0.2, isFirst ? 0.9 : 0.6] },
      mace: { turn: [1.15, 0, 0] },
      armLeft: { turn: [-0.3, 0, -0.9] },
      head: { turn: [0, isFirst ? 0.7 : 0.4, 0] },
      cape: { turn: [0.2, isFirst ? 0.3 : -0.4, 0] },
    },
    strike: {
      root: { turn: [0.18, isFirst ? 2.7 : 6, -0.12], stretch: [1.08, 0.9, 1.08] },
      armRight: { turn: [-0.75, 0, 1.15] },
      mace: { turn: [1.5, 0, 0] },
      armLeft: { turn: [0.4, 0, -1.3] },
      head: { turn: [0.1, -0.5, 0] },
      cape: { turn: [1, -0.9, 0], stretch: [1.1, 1, 1.3] },
    },
  }),
}

const stamp: Motion = {
  swing: 0.2,
  hop: 2.6,
  keys: (moment) => {
    const { shapes, side, isTurned, isLast } = moment
    if (shapes[0].effect === 'leap') return pounce.keys(moment)
    const foot = isTurned && !isLast ? sided('leg', side) : 'legRight'
    return {
      ready: { root: { turn: [-0.3, 0, side * 0.14] }, armRight: { turn: [-2.5, 0, 0.2] }, armLeft: { turn: [-2.3, 0, -0.2] }, mace: { turn: [-0.5, 0, 0] }, head: { turn: [-0.4, 0, 0] }, [foot]: { turn: [-0.9, 0, 0], shift: [0, 0.6, 0.4] } },
      strike: { root: { turn: [0.35, 0, 0], stretch: [1.24, 0.66, 1.24] }, armRight: { turn: [-0.9, 0, 0.3] }, mace: { turn: [1.3, 0, 0] }, armLeft: { turn: [-0.7, 0, -0.5] }, head: { turn: [0.35, 0, 0] }, cape: { turn: [1, 0, 0] } },
    }
  },
}

export const rig: Rig = {
  joints: {
    legLeft: { at: [-0.85, 1.5, 0] },
    legRight: { at: [0.85, 1.5, 0] },
    head: { at: [0, 3.7, 0.5] },
    crown: { at: [0, 5.1, -0.05], on: 'head' },
    armLeft: { at: [-1.95, 3.8, 0] },
    armRight: { at: [1.95, 3.8, 0] },
    mace: { at: [2.8, 1.75, 1], on: 'armRight' },
    cape: { at: [0, 4, -1.3] },
  },
  motions: { pounce, mace, stamp },
  impact: { colour: '#b08a4a', glow: 0.9, height: 1.4, width: 0.9 },
  stride: (beat, isTurned) => ({
    legLeft: { turn: [wave(beat, 2) * 0.5, 0, 0] },
    legRight: { turn: [-wave(beat, 2) * 0.5, 0, 0] },
    armLeft: { turn: [-wave(beat, 2) * (isTurned ? 0.9 : 0.4), 0, isTurned ? -0.4 : 0] },
    armRight: { turn: [wave(beat, 2) * 0.16, 0, 0] },
    head: { turn: [isTurned ? 0.25 : 0, wave(beat, 4) * (isTurned ? 0.5 : 0.15), 0] },
    cape: { turn: [0.15 + Math.abs(wave(beat, 2)) * 0.3, 0, 0] },
  }),
  turning: {
    stagger: (beat) => ({ root: { turn: [-0.25, 0, wave(beat, 1) * 0.16] }, head: { turn: [-0.3, wave(beat, 0.5) * 0.35, 0] }, armLeft: { turn: [-2.4, 0, 0.3] }, crown: { turn: [0, 0, wave(beat, 0.5) * 0.25] } }),
    snap: { root: { turn: [0.4, 0, 0], stretch: [1.2, 0.7, 1.2] }, armRight: { turn: [-2.7, 0, 0.5] }, armLeft: { turn: [-2.7, 0, -0.5] }, head: { turn: [-0.8, 0, 0] } },
  },
  turned: { cape: { stretch: [0.9, 1, 0.9] } },
  sheds: { crown: { throw: [-5, 9, 4], spin: [5, 1, 4] } },
}
