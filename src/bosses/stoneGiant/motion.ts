import { eachSide, sided, together, wave, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const bothFistsUp = eachSide('arm', (side) => ({ turn: [-2.7, 0, side * 0.25] }))
const bothFistsDown = eachSide('arm', (side) => ({ turn: [-0.85, 0, side * -0.15] }))

const rockfall: Motion = {
  swing: 0.12,
  keys: ({ side }) => ({
    ready: together(bothFistsUp, { root: { turn: [-0.28, 0, side * 0.1] }, head: { turn: [-0.45, 0, 0] } }),
    strike: together(bothFistsDown, { root: { turn: [0.5, 0, 0], shift: [0, -0.35, 0.5] }, head: { turn: [-0.2, 0, 0] } }, eachSide('fist', () => ({ turn: [-0.5, 0, 0] }))),
  }),
}

const avalanche: Motion = {
  swing: 0.14,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#dcecff', glow: 1.15, height: 4.2, width: 1.7, lean: 0.5 },
  keys: ({ side, isLast, isTurned }) => {
    const arm = isTurned ? 'armRight' : sided('arm', side)
    const rising = isLast && !isTurned ? bothFistsUp : { [arm]: { turn: [-2.9, 0, 0] as [number, number, number] } }
    const pounding = isLast && !isTurned ? bothFistsDown : { [arm]: { turn: [-0.7, 0, 0] as [number, number, number] } }
    return {
      ready: together(eachSide('arm', (way) => ({ turn: [-0.4, 0, way * 0.9] })), rising, { root: { turn: [-0.2, -side * 0.45, side * 0.24], shift: [0, 0.5, 0] }, head: { turn: [-0.75, side * 0.3, 0] }, [sided('leg', side)]: { shift: [0, 1, 0.5] } }),
      strike: together(eachSide('arm', (way) => ({ turn: [0.3, 0, way * 0.7] })), pounding, { root: { turn: [0.62, side * 0.4, -side * 0.2], shift: [0, -0.6, 0.6] }, head: { turn: [-0.5, 0, 0], glow: 0.8 } }),
    }
  },
}

const sweep: Motion = {
  swing: 0.1,
  impact: { height: 2.2 },
  keys: ({ side, isLast, isTurned }) => {
    if (isLast) return { ready: together(bothFistsUp, { root: { turn: [-0.3, 0, 0], shift: [0, 1.6, 0] }, head: { turn: [-0.5, 0, 0] } }), strike: together(bothFistsDown, { root: { turn: [0.3, 0, 0], shift: [0, -0.5, 0], stretch: [1.16, 0.8, 1.16] } }) }
    const arm = isTurned ? 1 : side
    return {
      ready: { root: { turn: [-0.05, arm * 1.05, 0] }, [sided('arm', arm)]: { turn: [0.7, 0, arm * 0.9] }, [sided('fist', arm)]: { turn: [-1.2, 0, 0] }, head: { turn: [0, -arm * 0.8, 0] } },
      strike: { root: { turn: [0.25, -arm * 0.75, 0], shift: [0, 0, 1.2] }, [sided('arm', arm)]: { turn: [-1.5, arm * 0.45, 0] }, [sided('fist', arm)]: { turn: [0, 0, 0], stretch: [1.25, 1.25, 1.25] }, head: { turn: [0, arm * 0.6, 0] } },
    }
  },
}

export const rig: Rig = {
  joints: {
    legLeft: { at: [-1.15, 1.7, 0] },
    legRight: { at: [1.15, 1.7, 0] },
    armLeft: { at: [-2.3, 4.5, 0] },
    armRight: { at: [2.3, 4.5, 0] },
    fistLeft: { at: [-3.05, 2.9, 0.35], on: 'armLeft' },
    fistRight: { at: [3.05, 2.9, 0.35], on: 'armRight' },
    head: { at: [0, 5.2, 0.5] },
  },
  motions: { rockfall, avalanche, sweep },
  impact: { colour: '#8d88ac', glow: 1, height: 2.6, width: 1.5 },
  stride: (beat, isTurned) => ({
    legLeft: { shift: [0, Math.max(0, wave(beat, 2)) * 0.5, wave(beat, 2, 0.5) * 0.4] },
    legRight: { shift: [0, Math.max(0, -wave(beat, 2)) * 0.5, -wave(beat, 2, 0.5) * 0.4] },
    armLeft: { turn: [-wave(beat, 2) * 0.3, 0, 0] },
    armRight: { turn: [wave(beat, 2) * (isTurned ? 0.7 : 0.3), 0, 0] },
    head: { turn: [0, wave(beat, 8) * 0.25, 0] },
  }),
  turning: {
    stagger: (beat) => ({ root: { turn: [0.1, 0, 0.22 + wave(beat, 0.5) * 0.05] }, armLeft: { turn: [0, 0, -0.4 + wave(beat, 0.25) * 0.12], glow: 0.7 }, armRight: { turn: [-1.3, -0.9, 0] }, head: { turn: [0.1, -0.6, 0] } }),
    snap: { root: { turn: [-0.35, 0, -0.4], shift: [0.5, 0, 0] }, armRight: { turn: [-2.5, 0, 0.5] }, head: { turn: [-0.8, 0, 0], glow: 1 } },
  },
  turned: { root: { turn: [0, 0, -0.07] }, head: { glow: 0.35 } },
  sheds: { armLeft: { throw: [-5, 5, 1], spin: [1, 0, 2.6] }, fistLeft: { throw: [-6.5, 3, 2.5], spin: [2, 0, 3] } },
}
