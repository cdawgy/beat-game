import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { onward } from '../../world/strikeShapes'

const cornerDistance = 6.5
const armsOut = eachSide('arm', (side) => ({ turn: [-0.5, 0, side * 0.7] }))

const souls: Motion = {
  keys: ({ side }) => ({
    ready: together(armsOut, { root: { turn: [-0.18, 0, 0], shift: [0, 0.5, 0] }, cloak: { stretch: [1.25, 1.05, 1.1] }, skullLeft: { shift: [2, 0.8, 0.8], glow: 0.6 }, skullRight: { shift: [-2, 0.8, 0.8], glow: 0.6 }, skullBack: { shift: [0, 1, 0.6], glow: 0.6 } }),
    strike: together(eachSide('arm', (way) => ({ turn: [-1.3, 0, way * 0.3] })), { root: { turn: [0.2, side * 0.25, 0] }, cloak: { turn: [0.5, 0, 0], stretch: [1.5, 1.1, 1.1] }, skullLeft: { shift: [-1.6, 0.6, 1], turn: [0, -0.7, 0] }, skullRight: { shift: [1.6, 0.6, 1], turn: [0, 0.7, 0] }, skullBack: { shift: [0, 2, 0] } }),
  }),
}

const cage: Motion = {
  recover: 0.6,
  swing: 0.12,
  impact: { height: 6, width: 1.1, colour: '#e4e0c8', glow: 1, lean: 0.12 },
  keys: ({ attack: { aim, target }, note, isLast }) => {
    const corner = (index: number, height: number): Triple => {
      const { x, z } = onward(target, aim + Math.PI / 4 + (index * Math.PI) / 2, isLast ? cornerDistance * 0.55 : cornerDistance)
      return [x, height, z]
    }
    const posted = (height: number): Keys => ({ skullLeft: { at: corner(0, height), glow: 0.8 }, skullRight: { at: corner(1, height), glow: 0.8 }, skullBack: { at: corner(2, height), glow: 0.8 }, staff: { at: corner(3, height), glow: 0.3 } })
    return {
      ready: together(posted(5), { root: { turn: [-0.15, 0, 0], shift: [0, 0.9, 0] }, armLeft: { turn: [-1.5, 0, note % 2 ? -1 : 0.2] }, armRight: { turn: [-1.5, 0, note % 2 ? 1 : -0.2] }, cloak: { stretch: [1.2, 1.1, 1] } }),
      strike: together(posted(2.2), { root: { turn: [0.25, 0, 0], shift: [0, 0.3, 0] }, armLeft: { turn: isLast ? [-1.4, 0.9, 0.5] : [-0.8, 0, -1.3] }, armRight: { turn: isLast ? [-1.4, -0.9, -0.5] : [-0.8, 0, 1.3] }, head: { turn: [0.3, 0, 0] } }),
    }
  },
}

const graves: Motion = {
  impact: { height: 3.4, width: 0.7, colour: '#e4e0c8', glow: 1 },
  keys: ({ side }) => ({
    ready: { root: { turn: [-0.2, 0, 0] }, staff: { shift: [0, 2.2, 0.6], turn: [-0.15, 0, 0], glow: 0.5 }, armRight: { turn: [-1.6, 0, 0.3] }, armLeft: { turn: [-0.9, 0, -0.9] }, head: { turn: [-0.3, 0, 0] } },
    strike: { root: { turn: [0.3, 0, side * 0.08] }, staff: { shift: [0, -0.5, 0.8], turn: [0.1, 0, 0] }, armRight: { turn: [-0.3, 0, 0.1] }, armLeft: { turn: [-1.8, 0, -0.5] }, head: { turn: [0.35, 0, 0] }, cloak: { turn: [0.35, 0, 0] } },
  }),
}

const fan: Motion = {
  keys: ({ side }) => ({
    ready: { root: { turn: [-0.1, -0.5, 0] }, staff: { turn: [-0.5, 0, -0.4], shift: [0.6, 0.6, -0.8], glow: 0.6 }, armRight: { turn: [0.5, 0, 0.7] }, armLeft: { turn: [-1.2, 0, -0.2] } },
    strike: { root: { turn: [0.2, 0.3, 0], shift: [0, 0, 0.7] }, staff: { turn: [1.25, side * 0.3, 0], shift: [-0.6, 0.6, 1.6] }, armRight: { turn: [-1.5, -0.3, 0] }, armLeft: { turn: [-0.4, 0, -1] }, cloak: { turn: [0.5, 0, 0] } },
  }),
}

export const rig: Rig = {
  joints: {
    head: { at: [0, 3.8, 0.1] },
    cloak: { at: [0, 3.8, -0.7] },
    armLeft: { at: [-0.9, 3.4, 0] },
    armRight: { at: [0.9, 3.4, 0] },
    skullLeft: { at: [-3.1, 3.6, -0.4] },
    skullRight: { at: [3.1, 3.6, -0.4] },
    skullBack: { at: [0, 5.6, -1.9] },
    staff: { at: [2.25, 2.9, 0.9] },
  },
  motions: { souls, cage, graves, fan },
  impact: { colour: '#5dff9b', glow: 1.5, height: 2.8, width: 0.8, lean: 0.15 },
  blinks: true,
  sway: (beat, isTurned) => ({
    skullLeft: { shift: [0, wave(beat, 4) * 0.5, wave(beat, 4, 1) * 0.7], turn: [0, wave(beat, 4) * 0.4, 0] },
    skullRight: { shift: [0, wave(beat, 4, 1.3) * 0.5, wave(beat, 4, 2.3) * 0.7], turn: [0, wave(beat, 4, 1.3) * 0.4, 0] },
    skullBack: { shift: [wave(beat, 4, 1) * 0.8, wave(beat, 4, 2.6) * 0.5, 0] },
    cloak: { turn: [0.08 + wave(beat, 2) * 0.08, 0, 0] },
    root: { shift: [0, isTurned ? 0.9 + wave(beat, 4) * 0.25 : 0, 0] },
  }),
  turning: {
    stagger: (beat) => ({ root: { shift: [0, 1.2, 0], turn: [-0.3, 0, wave(beat, 0.5) * 0.08] }, head: { turn: [-0.6, 0, 0] }, armLeft: { turn: [-1.7, 0, -1] }, armRight: { turn: [-1.7, 0, 1] }, staff: { shift: [0, 1.5, 0], turn: [0, 0, wave(beat, 0.5) * 0.12], glow: 1.2 }, cloak: { stretch: [1.4, 1.1, 1] } }),
    snap: { root: { stretch: [0.7, 1.35, 0.7], shift: [0, 1.8, 0] }, armLeft: { turn: [-2.6, 0, -0.5] }, armRight: { turn: [-2.6, 0, 0.5] }, cloak: { stretch: [1.7, 1.2, 1.2] } },
  },
  turned: { skullLeft: { glow: 0.5 }, skullRight: { glow: 0.5 }, skullBack: { glow: 0.5 }, cloak: { stretch: [1.15, 1, 1.1] } },
  sheds: { staff: { throw: [1, 0, 1], spin: [0, 0, 0], rests: 3.7 } },
}
