import { eachSide, gone, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const ears = (back: number, spread = 1, glow = 0): Keys => eachSide('ear', (side) => ({ turn: [0, side * back, 0], stretch: [spread, spread, 1], glow }))
const trunkAt = (lift: number, length = 1, swing = 0, glow = 0): Keys => ({ trunk: { turn: [lift, swing, 0], stretch: [1, length, 1], glow } })
const raisedLeg = (side: 'Left' | 'Right', lift: number): Keys => ({ [`legFront${side}`]: { turn: [-lift, 0, 0], shift: [0, lift * 1.4, lift * 0.5] } })
const head = (nod: number, turn = 0): Keys => ({ head: { turn: [nod, turn, 0] } })
const dust = (size: number, rise = 0): Keys => ({ dust: { stretch: [size, size, size], shift: [0, rise, 0] } })

const stamp: Motion = {
  swing: 0.1,
  impact: { height: 2.4, width: 1.2, lean: 0.5 },
  keys: ({ side, isLast }) => {
    const leg = side > 0 ? 'Right' : 'Left'
    return {
      ready: together(raisedLeg(leg, isLast ? 1.3 : 0.9), head(-0.25), trunkAt(-0.5), ears(-0.3), { root: { turn: [-0.14, 0, -side * 0.1], shift: [0, isLast ? 0.9 : 0.3, 0] } }, isLast ? raisedLeg(side > 0 ? 'Left' : 'Right', 1.3) : {}),
      strike: together(raisedLeg(leg, -0.15), head(0.3), trunkAt(0.2), ears(0.2), dust(isLast ? 1.6 : 1.3, 0.8), { root: { turn: [0.14, 0, side * 0.08], shift: [0, -0.4, 0], stretch: isLast ? [1.2, 0.8, 1.1] : [1.06, 0.92, 1.04] } }),
    }
  },
}

const rush: Motion = {
  swing: 0.1,
  recover: 0.6,
  impact: { height: 2, width: 0.9, lean: 0.9 },
  keys: ({ isLast, side }) => ({
    ready: together(head(isLast ? 0.5 : 0.2, isLast ? 0 : -side * 0.5), trunkAt(isLast ? 0.9 : 0.3, 0.8), ears(isLast ? 0.9 : 0.4), { root: { turn: [0.14, 0, 0], shift: [0, -0.3, -1] } }, raisedLeg('Left', isLast ? 0.5 : 0)),
    strike: together(head(-0.55, isLast ? 0 : side * 0.5), trunkAt(-1.6, 1.1), ears(-0.4, 1.15), { root: { turn: [isLast ? 0.2 : -0.06, 0, 0], shift: [0, 0.2, 0.9], stretch: isLast ? [0.92, 0.94, 1.22] : [1, 1, 1] } }),
  }),
}

const earsTrunkFoot: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#aca2b4', glow: 1.3, height: 2.2, width: 1 },
  keys: ({ note, isLast }) => {
    if (note === 0) return {
      ready: together(ears(1.15, 0.8, 0.6), trunkAt(0.9, 0.65), head(0.2), { root: { shift: [0, 0.2, -0.6], stretch: [0.94, 1.04, 1] } }),
      strike: together(ears(-1, 1.5, 1.2), trunkAt(0.9, 0.65), head(-0.15), dust(1.35, 0.5), { root: { stretch: [1.14, 0.95, 1] } }),
    }
    if (!isLast) return {
      ready: together(trunkAt(1.1, 0.55, 0, 0.8), ears(0.9), head(0.35), { root: { turn: [0.1, 0, 0], shift: [0, -0.2, -1] } }),
      strike: together(trunkAt(-1.75, 1.7, 0, 1), ears(-0.2, 1.1), head(-0.35), { root: { turn: [-0.08, 0, 0], shift: [0, 0.2, 1.2] } }),
    }
    return {
      ready: together(raisedLeg('Right', 1.3), raisedLeg('Left', 0.8), head(-0.35), trunkAt(-2, 1), ears(-0.5, 1.2), { root: { turn: [-0.3, 0, 0], shift: [0, 1.2, -0.4] } }),
      strike: together(raisedLeg('Right', -0.1), raisedLeg('Left', 0), head(0.35), trunkAt(0.1), ears(0.5), dust(1.7, 1), { root: { turn: [0.16, 0, 0], shift: [0, -0.5, 0.4], stretch: [1.18, 0.82, 1.1] } }),
    }
  },
}

const legs = (beat: number): Keys => ({
  legFrontLeft: { turn: [wave(beat, 2) * 0.3, 0, 0] },
  legBackRight: { turn: [wave(beat, 2) * 0.3, 0, 0] },
  legFrontRight: { turn: [-wave(beat, 2) * 0.3, 0, 0] },
  legBackLeft: { turn: [-wave(beat, 2) * 0.3, 0, 0] },
})

export const rig: Rig = {
  joints: {
    head: { at: [0, 5.3, 0.9] },
    earLeft: { at: [-1.1, 5.6, 0.9], on: 'head' },
    earRight: { at: [1.1, 5.6, 0.9], on: 'head' },
    trunk: { at: [0, 4.6, 2.4], on: 'head' },
    tuskLeft: { at: [-0.95, 4.5, 1.9], on: 'head' },
    tuskRight: { at: [0.95, 4.5, 1.9], on: 'head' },
    legFrontLeft: { at: [-1.45, 4.4, 0.1] },
    legFrontRight: { at: [1.45, 4.4, 0.1] },
    legBackLeft: { at: [-1.45, 4, -2.9] },
    legBackRight: { at: [1.45, 4, -2.9] },
    tail: { at: [0, 4.7, -3.6] },
    dust: { at: [0, 3.4, -1.1] },
    dustLeft: { at: [-3.8, 4, 0.2], on: 'earLeft' },
    dustRight: { at: [3.8, 4, 0.2], on: 'earRight' },
  },
  motions: { stamp, rush, earsTrunkFoot },
  impact: { colour: '#aca2b4', glow: 1.2, height: 2, width: 1 },
  stride: (beat) => together(legs(beat), trunkAt(wave(beat, 4) * 0.2, 1, wave(beat, 2) * 0.15)),
  sway: (beat, isTurned) => ({
    earLeft: { turn: [0, -wave(beat, 2) * 0.22, 0] },
    earRight: { turn: [0, wave(beat, 2) * 0.22, 0] },
    tail: { turn: [0, 0, wave(beat, 2) * 0.35] },
    head: { turn: [0, wave(beat, 8) * (isTurned ? 0.2 : 0.08), 0] },
  }),
  turning: {
    stagger: (beat) => together(ears(wave(beat, 0.5) * 0.9, 1.1), trunkAt(-0.6, 1, wave(beat, 1) * 0.8), head(-0.2, wave(beat, 0.5) * 0.35), dust(1.3 + wave(beat, 0.25) * 0.2, 0.6), { root: { turn: [0, wave(beat, 0.5) * 0.18, wave(beat, 0.5) * 0.14] } }),
    snap: together(ears(-0.4, 1.35, 1.4), trunkAt(-2.3, 1.2), head(-0.4), raisedLeg('Left', 0.9), raisedLeg('Right', 0.9), { root: { turn: [-0.28, 0, 0], shift: [0, 1, 0], glow: 0.5 } }),
  },
  turned: { dust: gone, dustLeft: gone, dustRight: gone, ...ears(0.25, 0.7) },
}
