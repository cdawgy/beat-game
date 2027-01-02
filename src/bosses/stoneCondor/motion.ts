import { eachSide, together, wave, type Keys, type Motion, type Moment, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'

const leftFold = 0.6

const wings = (key: (side: 1 | -1) => { sweep?: number; lift?: number; tip?: number }, isTurned = false): Keys =>
  together(
    eachSide('wing', (side) => {
      const { sweep = 0, lift = 0 } = key(side)
      const hurt = isTurned && side < 0 ? 0.2 : 1
      return { turn: [0, side * sweep * hurt, side * lift * hurt] }
    }),
    eachSide('wingTip', (side) => ({ turn: [0, 0, side * (key(side).tip ?? 0)] })),
  )

const centreOf = ({ shapes: [{ centre }] }: Moment): Triple => [centre.x, 0, centre.z]

const wingbeat: Motion = {
  swing: 0.1,
  impact: { height: 3, width: 0.8, lean: 0.8 },
  keys: ({ side, isTurned }) => {
    const way = -side
    return {
      ready: together(
        wings((each) => (each === way ? { sweep: 1.35, lift: 0.35, tip: 0.3 } : { sweep: -0.2, lift: 0.1 }), isTurned),
        { root: { turn: [-0.2, way * -0.6, way * -0.2], shift: [0, 1.2, -0.8] }, neck: { turn: [-0.2, way * -0.3, 0] }, tail: { turn: [0, way * -0.4, 0] } },
      ),
      strike: together(
        wings((each) => (each === way ? { sweep: -1.25, lift: -0.15, tip: -0.3 } : { sweep: 0.6, lift: 0.2 }), isTurned),
        { root: { turn: [0.35, way * 0.6, way * 0.25], shift: [0, -0.2, 0.9] }, neck: { turn: [0.3, way * 0.3, 0] }, tail: { turn: [0.3, way * 0.4, 0] } },
      ),
    }
  },
}

const drop: Motion = {
  swing: 0.2,
  hop: 2.4,
  impact: { height: 2.2, width: 1.5, lean: 0.9 },
  keys: (moment) => {
    const { isTurned, shapes: [blow] } = moment
    const leaps = blow.effect === 'leap'
    return {
      ready: together(wings(() => ({ sweep: 1.1, lift: -0.6, tip: -0.5 }), isTurned), { root: { turn: [-0.3, 0, 0], shift: [0, 2, 0], stretch: [0.9, 1.15, 0.9] }, legs: { turn: [0.6, 0, 0] }, neck: { turn: [-0.3, 0, 0] }, head: { turn: [0.5, 0, 0] } }),
      strike: together(wings(() => ({ sweep: -0.2, lift: 0.55, tip: 0.35 }), isTurned), { root: { turn: [0.1, 0, 0], shift: [0, -0.8, 0], stretch: [1.25, 0.75, 1.25], at: leaps ? centreOf(moment) : undefined }, legs: { turn: [-1, 0, 0], stretch: [1.2, 1.2, 1.2] }, neck: { turn: [0.6, 0, 0] }, tail: { turn: [-0.5, 0, 0] } }),
    }
  },
}

const glide: Motion = {
  swing: 0.14,
  faces: 'start',
  impact: { height: 1.6, width: 0.9, lean: 0.9 },
  keys: (moment) => {
    const { isTurned, side } = moment
    if (isTurned)
      return {
        ready: together(wings(() => ({ sweep: 0.5, lift: 0.5 }), true), { root: { turn: [-0.15, 0, side * 0.2], shift: [0, 3, 0], stretch: [0.95, 1.08, 0.95] }, legs: { turn: [0.7, 0, 0] }, neck: { turn: [-0.2, 0, 0] } }),
        strike: together(wings(() => ({ sweep: 0, lift: -0.35 }), true), { root: { turn: [0.25, 0, side * -0.2], shift: [0, -0.6, 0], stretch: [1.2, 0.78, 1.2], at: centreOf(moment) }, legs: { turn: [-0.7, 0, 0] }, neck: { turn: [0.35, 0, 0] } }),
      }
    return {
      ready: together(wings(() => ({ sweep: 0.7, lift: 0.4, tip: 0.2 })), { root: { turn: [0.4, 0, side * 0.08], shift: [0, 1.6, 0] }, neck: { turn: [0.1, 0, 0] }, head: { turn: [-0.45, 0, 0] }, legs: { turn: [0.9, 0, 0] }, tail: { turn: [-0.5, 0, 0] } }),
      strike: together(wings(() => ({ sweep: 0.95, lift: -0.45, tip: -0.35 })), { root: { turn: [0.6, 0, side * -0.08], shift: [0, 0.4, 0], stretch: [1.08, 0.92, 1.08] }, neck: { turn: [0.25, 0, 0] }, head: { turn: [-0.6, 0, 0] }, legs: { turn: [1.1, 0, 0] }, tail: { turn: [-0.2, 0, 0] } }),
    }
  },
}

export const rig: Rig = {
  joints: {
    wingLeft: { at: [-1.6, 6.6, -0.4] },
    wingRight: { at: [1.6, 6.6, -0.4] },
    wingTipLeft: { at: [-4.1, 7.2, -0.1], on: 'wingLeft' },
    wingTipRight: { at: [4.1, 7.2, -0.1], on: 'wingRight' },
    neck: { at: [0, 6.1, -0.15] },
    head: { at: [0, 7.9, 0.15], on: 'neck' },
    tail: { at: [0, 3.8, -1.5] },
    legs: { at: [0, 3.3, 0.1] },
  },
  motions: { wingbeat, drop, glide },
  impact: { colour: '#ffd890', glow: 1.3, height: 2.4, width: 0.9 },
  sway: (beat, isTurned) => ({
    neck: { turn: [wave(beat, 4) * 0.08, 0, 0] },
    head: { turn: [0, wave(beat, 8) * 0.25, 0] },
    tail: { turn: [wave(beat, 2) * 0.08, wave(beat, 4) * 0.12, 0] },
    wingTipRight: { turn: [0, 0, wave(beat, 2) * 0.1] },
    root: { turn: [0, 0, isTurned ? 0.12 + wave(beat, 2) * 0.05 : 0] },
  }),
  turning: {
    stagger: (beat) => together(wings((side) => ({ lift: side < 0 ? -0.5 + wave(beat, 0.25) * 0.15 : 0.6, sweep: 0.2 })), { root: { turn: [0.2, wave(beat, 1) * 0.15, wave(beat, 0.5) * 0.2], shift: [0, -0.8, 0] }, head: { turn: [0.4, 0, wave(beat, 0.5) * 0.3] } }),
    snap: together(wings((side) => ({ lift: side < 0 ? -0.4 : 0.9, sweep: -0.2 })), { root: { turn: [-0.35, 0, -0.25], shift: [0, 1.2, 0], stretch: [1.15, 1.15, 1.15] }, neck: { turn: [-0.5, 0, 0] } }),
  },
  turned: { wingLeft: { turn: [0, -0.15, leftFold], shift: [-0.7, -0.5, 0.2] }, head: { turn: [0.12, 0, 0] } },
  sheds: { wingTipLeft: { throw: [-7, 5, -2], spin: [1.5, 1, 3] } },
}
