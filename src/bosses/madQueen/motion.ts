import { eachSide, sided, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const arms = (lift: number, out: number, hand = 0): Keys => together(eachSide('arm', (side) => ({ turn: [lift, 0, side * out] })), eachSide('hand', (side) => ({ turn: [hand, 0, side * out * 0.5] })))

const curtsey: Motion = {
  swing: 0.12,
  recover: 0.6,
  keys: ({ isLast, side }) => ({
    ready: isLast
      ? together(arms(-0.5, 1, -0.3), { root: { shift: [0, 1.4, 0], turn: [-0.15, 0, 0] }, head: { turn: [-0.35, 0, 0] }, gown: { stretch: [0.75, 1.15, 0.75] } })
      : together(arms(-0.2, 0.3), { root: { turn: [-0.1, 0, side * 0.1] }, [sided('arm', side)]: { turn: [-1.9, 0, side * 0.4] }, [sided('hand', side)]: { turn: [-0.6, 0, 0] }, head: { turn: [-0.15, side * 0.25, 0] } }),
    strike: isLast
      ? together(arms(0.5, 1.2, 0.3), { root: { shift: [0, -1.2, 0], turn: [0.5, 0, 0], stretch: [1.12, 0.85, 1.12] }, head: { turn: [0.6, 0, 0] }, gown: { stretch: [1.9, 0.6, 1.9], glow: 0.8 }, thorns: { stretch: [1.7, 0.8, 1.7], glow: 0.8 } })
      : together(arms(0.1, 0.4), { root: { turn: [0.15, side * -0.25, 0] }, [sided('arm', side)]: { turn: [-0.6, side * -0.4, 0] }, [sided('hand', side)]: { turn: [1, 0, 0], glow: 0.6 }, head: { turn: [0.2, side * -0.2, 0] }, gown: { turn: [0, side * 0.5, 0] } }),
  }),
}

const conducted: ((side: 1 | -1) => { ready: Keys; strike: Keys })[] = [
  () => ({ ready: together(arms(-0.3, 0.9), { root: { turn: [0, -1, 0] } }), strike: together(arms(0, 1.3), { root: { turn: [0.05, 1.1, 0] }, gown: { turn: [0, 1, 0], stretch: [1.35, 0.9, 1.35] } }) }),
  () => ({ ready: together(arms(-2.3, 0.5), { root: { shift: [0, 0.8, 0] } }), strike: together(arms(-1.5, -0.5, 0.4), { root: { turn: [0.15, 0, 0] }, crown: { shift: [0, 0.6, 0], glow: 1 } }) }),
  () => ({ ready: together(arms(-0.5, -0.4), { head: { turn: [0, -0.9, 0] } }), strike: together(arms(-1.3, 1.2, 0.2), { head: { turn: [0, 0.9, 0] }, root: { turn: [0, 0.5, 0] } }) }),
  () => ({ ready: together(arms(0.2, 0.3), { armRight: { turn: [-2.8, 0, 0.2] }, root: { turn: [-0.2, 0, 0] } }), strike: together(arms(0.3, 0.5), { armRight: { turn: [-0.5, -0.3, 0] }, handRight: { turn: [1.1, 0, 0], glow: 0.8 }, root: { turn: [0.3, 0, 0] } }) }),
  () => ({ ready: together(arms(-1.4, -0.5), { root: { shift: [0, 0.3, -0.8] } }), strike: together(arms(-1.5, 0.45, 0.7), { root: { turn: [0.25, 0, 0], shift: [0, 0, 1] }, thorns: { stretch: [1.4, 1, 1.4], glow: 1 } }) }),
  () => ({ ready: together(arms(-2.7, 0.3, -0.5), { root: { shift: [0, 1.8, 0], turn: [-0.2, 0, 0] }, head: { turn: [-0.5, 0, 0] } }), strike: together(arms(0.4, 1.3, 0.5), { root: { shift: [0, -1.1, 0], turn: [0.35, 0, 0] }, head: { turn: [0.5, 0, 0] }, gown: { stretch: [1.8, 0.65, 1.8], glow: 1 } }) }),
]

const encore: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#7de8ff', glow: 1.6, height: 3, width: 0.8 },
  keys: ({ note, side }) => conducted[note % conducted.length](side),
}

const aisle: Motion = {
  swing: 0.1,
  impact: { colour: '#8a68c0', glow: 1.2, height: 4.2, width: 0.8, lean: 0.5 },
  keys: ({ note, side }) => ({
    ready: together(arms(-1.3, note % 2 ? 0.8 : -0.5), { root: { turn: [-0.1, side * 0.15, 0] }, thorns: { stretch: [0.85, 1, 0.85] } }),
    strike: together(arms(-1.5, note % 2 ? -0.5 : 0.8, 0.5), { root: { turn: [0.18, side * -0.15, 0] }, thorns: { stretch: [1.45, 1.1, 1.45], glow: 1, turn: [0, side * 0.4, 0] }, head: { turn: [0.15, 0, 0] } }),
  }),
}

const petals: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  keys: ({ note, side }) => ({
    ready: together(arms(-1, 0.6), { root: { turn: [0, note * 1.05 - 0.4, side * 0.1], shift: [0, 0.5, 0] }, gown: { stretch: [0.95, 1.05, 0.95], turn: [0, -0.5, 0] } }),
    strike: together(arms(-0.4, 1.1), { root: { turn: [0.05, note * 1.05 + 0.65, side * -0.1], shift: [0, -0.1, 0] }, gown: { stretch: [1.5, 0.8, 1.5], turn: [0, 0.8, 0], glow: 0.5 }, head: { turn: [0, -0.5, side * 0.15] } }),
  }),
}

const oneMoreSong: Motion = {
  swing: 0.16,
  hop: 4.5,
  impact: { colour: '#b57bff', glow: 1.5 },
  keys: ({ shapes: [{ effect, centre }] }) =>
    effect === 'leap'
      ? {
          ready: together(arms(0.6, 0.5), { root: { turn: [0.15, 0, 0], stretch: [1.08, 0.85, 1.08] }, gown: { stretch: [1.15, 0.9, 1.15] } }),
          strike: together(arms(-2.2, 0.7), { root: { at: [centre.x, 0, centre.z], stretch: [1.15, 0.8, 1.15] }, gown: { stretch: [1.35, 0.8, 1.35] }, head: { turn: [0.3, 0, 0] } }),
        }
      : {
          ready: together(arms(-1, -0.5, -0.4), { root: { turn: [-0.05, -0.8, 0] }, head: { turn: [0.3, 0, 0] } }),
          strike: together(arms(-0.7, 1.1, 0.3), { root: { turn: [-0.1, 0.8, 0] }, head: { turn: [-0.5, 0, 0] }, gown: { stretch: [1.35, 1, 1.35], glow: 0.8 } }),
        },
}

export const rig: Rig = {
  joints: {
    armLeft: { at: [-1.45, 8.3, 0] },
    armRight: { at: [1.45, 8.3, 0] },
    handLeft: { at: [-3.6, 7, 0.5], on: 'armLeft' },
    handRight: { at: [3.6, 7, 0.5], on: 'armRight' },
    head: { at: [0, 8.7, 0] },
    crown: { at: [0, 10.8, 0.05], on: 'head' },
    gown: { at: [0, 4.2, 0] },
    thorns: { at: [0, 3.6, 0] },
  },
  motions: { curtsey, encore, aisle, petals, oneMoreSong },
  impact: { colour: '#b57bff', glow: 1.4, height: 2.6, width: 0.9 },
  sway: (beat, isTurned) => ({
    gown: { turn: [0, wave(beat, 3) * 0.35, 0] },
    thorns: { turn: [0, -wave(beat, 3) * 0.25, 0] },
    head: { turn: [0, 0, wave(beat, 6) * 0.1] },
    root: { turn: [0, 0, wave(beat, 3) * (isTurned ? 0.12 : 0.04)] },
  }),
  stride: (beat) => ({ armLeft: { turn: [wave(beat, 3) * 0.25, 0, 0] }, armRight: { turn: [wave(beat, 3, 0.75) * 0.25, 0, 0] } }),
  turning: {
    stagger: (beat) => together(arms(-2.2, -0.55, -0.9), { root: { turn: [0.3, wave(beat, 0.5) * 0.12, 0], shift: [0, -0.5, 0] }, head: { turn: [0.55, wave(beat, 0.5) * 0.25, 0] }, gown: { stretch: [0.8, 1.05, 0.8] } }),
    snap: together(arms(-2.6, 0.8, -0.3), { root: { turn: [-0.35, 0, 0], shift: [0, 1.6, 0] }, head: { turn: [-0.7, 0, 0] }, gown: { stretch: [1.5, 1, 1.5], glow: 1.2 } }),
  },
  turned: { gown: { stretch: [1.22, 0.9, 1.22], glow: 0.45 }, thorns: { stretch: [1.25, 1.1, 1.25], glow: 0.35 }, head: { glow: 0.15 } },
  sheds: { crown: { throw: [3, 8, 6], spin: [4, 1, 2] } },
}
