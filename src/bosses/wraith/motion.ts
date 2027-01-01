import { eachSide, together, wave, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { onward } from '../../world/strikeShapes'

const rush: Motion = {
  swing: 0.07,
  recover: 0.4,
  keys: ({ side }) => ({
    ready: together(eachSide('arm', (way) => ({ turn: [0.7, 0, way * 0.9] })), eachSide('scythe', (way) => ({ turn: [0.9, 0, way * -0.5], shift: [way * 0.5, 0.8, -1.4] })), { root: { turn: [-0.5, side * 0.3, 0], shift: [0, 0.5, -1.2] }, head: { turn: [0.3, 0, 0] }, hem: { stretch: [1.2, 0.9, 1.2] } }),
    strike: together(eachSide('arm', (way) => ({ turn: [-1.2, 0, way * 0.2] })), eachSide('scythe', (way) => ({ turn: [1.5, way * -0.7, 0], shift: [way * -0.6, 0.6, 1.4] })), { root: { turn: [0.95, 0, 0], stretch: [0.8, 0.85, 1.4] }, head: { turn: [-0.7, 0, 0] }, hem: { turn: [0.9, 0, 0], stretch: [0.9, 1.6, 1] } }),
  }),
}

const harvest: Motion = {
  swing: 0.16,
  recover: 0.5,
  faces: 'start',
  impact: { colour: '#7dfcff', glow: 1.3, height: 2.4, width: 0.5, lean: 1.1 },
  keys: ({ shapes: [cut], attack: { target, aim }, side }) => {
    const isRing = cut.shape === 'arc'
    const flung = (way: number, turn: number, height: number): Triple => {
      const { x, z } = onward(target, aim + (way * Math.PI) / 2 + turn, isRing ? 7.2 : 1.8)
      return [x, height, z]
    }
    return {
      ready: together(eachSide('arm', (way) => ({ turn: [-2.3, 0, way * 0.6] })), eachSide('scythe', (way) => ({ at: flung(way, -1.2, 4.5), turn: [0.5, way * 1.4, 0], glow: 0.7 })), { root: { turn: [-0.25, 0, 0], shift: [0, 0.8, 0] }, head: { turn: [-0.4, 0, 0] } }),
      strike: together(eachSide('arm', (way) => ({ turn: [-1.1, way * -0.8, 0] })), eachSide('scythe', (way) => ({ at: flung(way, 1.6, 1.2), turn: [1.5, way * 1.4 + 6.3, 0], glow: 1.2 })), { root: { turn: [0.35, side * 0.5, 0] }, head: { turn: [0.2, 0, 0] }, hem: { turn: [0, 1.5, 0], stretch: [1.25, 1, 1.25] } }),
    }
  },
}

const scatter: Motion = {
  swing: 0.1,
  keys: ({ side }) => ({
    ready: together(eachSide('arm', (way) => ({ turn: [-0.4, 0, way * 1.1] })), eachSide('scythe', (way) => ({ turn: [0, 0, way * -1.1], shift: [way * 1.2, 0.8, 0] })), { root: { turn: [-0.1, side * -1.6, 0], shift: [0, 0.6, 0] }, lights: { stretch: [0.6, 1, 0.6], glow: 0.8 } }),
    strike: together(eachSide('arm', (way) => ({ turn: [-0.3, 0, way * 1.3] })), eachSide('scythe', (way) => ({ turn: [0.4, 0, way * -1.5], shift: [way * 1.8, 0.6, 0] })), { root: { turn: [0.25, side * 1.6, 0] }, lights: { stretch: [2.4, 1, 2.4], turn: [0, side * 1.5, 0], glow: 1.5 }, hem: { stretch: [1.5, 0.9, 1.5] } }),
  }),
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 3.4, 0] },
    armLeft: { at: [-0.9, 3.4, 0.2] },
    armRight: { at: [0.9, 3.4, 0.2] },
    scytheLeft: { at: [-2.3, 2.9, 0.7] },
    scytheRight: { at: [2.3, 2.9, 0.7] },
    hem: { at: [0, 1.4, 0] },
    lights: { at: [0, 0.9, 0] },
  },
  motions: { rush, harvest, scatter },
  impact: { colour: '#a98bff', glow: 1.3, height: 1.8, width: 0.6, lean: 0.7 },
  sway: (beat, isTurned) => ({
    hem: { turn: [0.12 + wave(beat, 2) * 0.14, wave(beat, 4) * 0.3, 0] },
    lights: { turn: [0, beat * 0.5, 0], shift: [0, wave(beat, 2) * 0.3, 0] },
    head: { turn: [0, 0, wave(beat, 4) * 0.1] },
    root: { turn: [0, 0, isTurned ? wave(beat, 4) * 0.22 : 0] },
  }),
  turning: {
    stagger: (beat) => together(eachSide('arm', (way) => ({ turn: [-1.4, way * -1, 0] })), { root: { turn: [0.45, wave(beat, 0.5) * 0.15, 0], stretch: [0.85, 0.85, 0.85] }, head: { turn: [0.5, 0, 0] }, lights: { stretch: [0.4, 1, 0.4], glow: 1 } }),
    snap: together(eachSide('arm', (way) => ({ turn: [-2.6, 0, way * 0.5] })), eachSide('scythe', (way) => ({ shift: [way * 1.4, 2.4, 0], turn: [0, 0, way * -0.7] })), { root: { turn: [-0.5, 0, 0], stretch: [1.2, 1.35, 1.2], shift: [0, 1, 0] }, head: { turn: [-0.7, 0, 0] }, lights: { stretch: [3, 1, 3] } }),
  },
  turned: { head: { glow: 0.5 }, lights: { stretch: [1.5, 1, 1.5], glow: 1 }, hem: { stretch: [1.15, 1.25, 1.15] } },
}
