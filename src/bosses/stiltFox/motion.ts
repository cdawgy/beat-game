import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const sliceTurn = Math.PI / 3

const stamp: Motion = {
  swing: 0.09,
  recover: 0.5,
  keys: ({ side, isTurned }) => {
    const foot = isTurned ? 1 : side
    return {
      ready: { root: { turn: [-0.22, 0, foot * 0.14], shift: [0, 0.6, -1] }, [sided('stilt', foot)]: { turn: [-0.95, 0, 0], shift: [0, 0.4, 0] }, [sided('stilt', -foot)]: { turn: [0.2, 0, 0] }, armLeft: { turn: [0, 0, -0.6] }, armRight: { turn: [-0.5, 0, 0.4] }, head: { turn: [0.3, 0, 0] }, tail: { turn: [0, 0.5, 0] } },
      strike: { root: { turn: [0.3, 0, foot * -0.1], shift: [0, -0.5, 0.6] }, [sided('stilt', foot)]: { turn: [-0.5, 0, 0] }, [sided('stilt', -foot)]: { turn: [0.65, 0, 0] }, armLeft: { turn: [0.5, 0, -1] }, armRight: { turn: [0.6, 0, 0.9] }, hat: { shift: [0, 1.2, -0.4], turn: [-0.4, 0, 0] }, tail: { turn: [0.5, -0.4, 0] } },
    }
  },
}

const wheel: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ffb347', glow: 1.5, height: 2.6, width: 0.9, lean: 0.6 },
  keys: ({ note, side }) => {
    const splits = eachSide('stilt', (way) => ({ turn: [0, 0, way * 0.62] }))
    return {
      ready: together(splits, { root: { turn: [0.05, note * sliceTurn - 0.35, 0], shift: [0, -0.9, 0] }, armLeft: { turn: [0, 0, 0.5] }, armRight: { turn: [0, 0, 1.1] }, cane: { turn: [1.2, 0, 0.9] }, head: { turn: [-0.3, 0.35, side * 0.25] }, hat: { shift: [0, 0.9, 0], turn: [0, note, 0] }, tail: { turn: [0, -0.5, 0] } }),
      strike: together(splits, { root: { turn: [0.1, note * sliceTurn + 0.95, side * 0.08], shift: [0, -1.5, 0] }, armLeft: { turn: [0, 0, -0.1] }, armRight: { turn: [0, 0, 0.5] }, cane: { turn: [1.5, 0, 1.3], glow: 1 }, head: { turn: [0.1, -0.5, side * -0.2] }, hat: { shift: [0, 2.6, 0], turn: [0, note + 2, 0] }, tail: { turn: [0, 0.7, 0] } }),
    }
  },
}

const caneAndHat: Motion = {
  swing: 0.12,
  keys: ({ shapes: [{ shape, centre }] }) => {
    if (shape === 'circle') {
      const overHero: Triple = [centre.x, 9, centre.z]
      const onHero: Triple = [centre.x, 0.8, centre.z]
      return {
        ready: { root: { turn: [-0.15, 0, 0] }, hat: { at: overHero, stretch: [3, 3, 3] }, armLeft: { turn: [-2.2, 0, 0.2] }, head: { turn: [-0.3, 0, 0] } },
        strike: { root: { turn: [0.25, 0, 0] }, hat: { at: onHero, stretch: [5, 2.6, 5], glow: 0.6 }, armLeft: { turn: [-0.9, 0, 0] }, head: { turn: [0.3, 0, 0] } },
      }
    }
    return {
      ready: { root: { turn: [-0.15, 0.8, 0] }, armRight: { turn: [0.6, 0, 0.8] }, cane: { turn: [-0.9, 0, 0] }, head: { turn: [0, -0.7, 0] } },
      strike: { root: { turn: [0.25, -0.5, 0], shift: [0, 0, 0.8] }, armRight: { turn: [-1.6, 0, 0.1] }, cane: { turn: [1.9, 0, 0], shift: [0, 0, 1.6], glow: 1.5 }, head: { turn: [0, 0.4, 0] } },
    }
  },
}

const hopping = (beat: number): Keys => ({ root: { shift: [0, Math.abs(Math.sin(beat * Math.PI)) * 1.7, 0], turn: [0, 0, wave(beat, 2) * 0.12] }, stiltRight: { turn: [Math.sin(beat * Math.PI * 2) * 0.2, 0, -0.18] }, armLeft: { turn: [0, 0, wave(beat, 1) * 0.5] }, armRight: { turn: [0, 0, wave(beat, 1, 0.3) * 0.4] } })

const striding = (beat: number): Keys => ({ stiltLeft: { turn: [wave(beat, 2) * 0.32, 0, 0] }, stiltRight: { turn: [-wave(beat, 2) * 0.32, 0, 0] }, armLeft: { turn: [-wave(beat, 2) * 0.3, 0, 0] }, armRight: { turn: [wave(beat, 2) * 0.3, 0, 0] } })

export const rig: Rig = {
  joints: {
    stiltLeft: { at: [-0.65, 7.2, 0] },
    stiltRight: { at: [0.65, 7.2, 0] },
    head: { at: [0, 9.3, 0.1] },
    hat: { at: [0.3, 10.6, -0.3], on: 'head' },
    armLeft: { at: [-0.95, 9.05, 0] },
    armRight: { at: [0.95, 9.05, 0] },
    cane: { at: [2.15, 8.45, 0.55], on: 'armRight' },
    tail: { at: [0.2, 8.1, -0.5] },
  },
  motions: { stamp, wheel, caneAndHat },
  impact: { colour: '#ffd060', glow: 1.3, height: 1.8, width: 0.8 },
  stride: (beat, isTurned) => (isTurned ? hopping(beat) : striding(beat)),
  sway: (beat) => ({ tail: { turn: [0, wave(beat, 2) * 0.3, 0] }, hat: { turn: [0, 0, wave(beat, 2) * 0.08] }, head: { turn: [0, 0, wave(beat, 4) * 0.08] } }),
  turning: {
    stagger: (beat) => together(eachSide('arm', (way) => ({ turn: [0, 0, way * (0.9 + wave(beat, 0.5, way * 0.2) * 0.5)] })), { root: { turn: [0, 0, 0.18 + wave(beat, 1) * 0.16] }, stiltLeft: { turn: [0, 0, -0.25 + wave(beat, 0.25) * 0.08], glow: 0.8 }, head: { turn: [0.5, 0, 0] } }),
    snap: { root: { turn: [0.2, 0, 0.55], shift: [0, -1.8, 0] }, armLeft: { turn: [0, 0, 1.5] }, armRight: { turn: [0, 0, 1] }, hat: { shift: [0, 2, 0] }, head: { turn: [-0.5, 0, -0.3] } },
  },
  turned: { root: { turn: [0, 0, 0.1] } },
  sheds: { stiltLeft: { throw: [-5, 1, 2], spin: [0.4, 0, 1.4] } },
}
