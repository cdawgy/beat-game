import { eachSide, together, wave, type Key, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const arms = (key: (side: 1 | -1) => Key): Keys => eachSide('arm', key)
const pans = (key: (side: 1 | -1) => Key): Keys => eachSide('pan', key)
const armAt = (side: 1 | -1, lift: number, forward = 0, long = 1): Key => ({ turn: [0, side * -forward, side * lift], stretch: [long, 1, 1] })

const scales: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ffc93c', height: 2.6, width: 1 },
  keys: ({ isLast, isTurned, shapes: [{ centre }], attack: { aim, target } }) => {
    const side = (centre.x - target.x) * Math.cos(aim) - (centre.z - target.z) * Math.sin(aim) < 0 ? -1 : 1
    if (isLast) {
      return {
        ready: together(arms((way) => armAt(way, 0.75, 0.9)), pans((way) => ({ turn: [0, 0, way * -0.75], glow: 0.8 })), { root: { turn: [-0.2, 0, 0], shift: [0, 0.7, 0] }, hat: { shift: [0, 0.5, 0] } }),
        strike: together(arms((way) => armAt(way, -0.75, 1.35, 1.15)), pans((way) => ({ turn: [0, 0, way * 0.75], glow: 1.4 })), { root: { turn: [0.35, 0, 0], shift: [0, -0.5, 0] }, ledger: { turn: [0, -0.6, 0], glow: 1 } }),
      }
    }
    const tipped = (way: 1 | -1) => (isTurned ? way > 0 : way === side)
    const across = isTurned && side < 0 ? 2.5 : 0.2
    return {
      ready: together(arms((way) => armAt(way, 0.1, tipped(way) ? across : 0.2, 1.1)), pans((way) => ({ turn: [0, 0, way * -0.1], glow: way === side ? 1 : 0 })), { root: { turn: [0, 0, side * -0.16], shift: [side * 0.5, 0.3, 0] }, hat: { turn: [0, 0, side * -0.25] } }),
      strike: together(arms((way) => (tipped(way) ? armAt(way, -0.8, across, 1.2) : armAt(way, 0.9, 0.2))), pans((way) => ({ turn: [0, 0, way * (tipped(way) ? 0.8 : -0.9)], glow: tipped(way) ? 1.5 : 0 })), { root: { turn: [0.08, 0, side * -0.34], shift: [side * 1.1, -0.4, 0] }, hat: { turn: [0, 0, side * -0.4] } }),
    }
  },
}

const ledgerLines: Motion = {
  swing: 0.07,
  impact: { colour: '#fff4c0', height: 5, width: 0.5 },
  keys: ({ side }) => ({
    ready: together(arms((way) => armAt(way, 0.35, -0.35)), { ledger: { turn: [0, -1.3, 0], glow: 1.8 }, root: { turn: [-0.18, side * 0.25, 0], shift: [0, 0.4, -0.4] }, hat: { shift: [0, 0.6, 0], turn: [-0.15, 0, 0] } }),
    strike: together(arms((way) => armAt(way, -0.1, 0.7)), { ledger: { turn: [0, 0, 0], stretch: [1.25, 1.2, 1.4], glow: 0.9 }, root: { turn: [0.2, side * -0.2, 0], shift: [0, 0, 0.9] }, hat: { turn: [0.25, 0, 0] } }),
  }),
}

const audit: Motion = {
  swing: 0.12,
  faces: 'nothing',
  impact: { height: 1.6, width: 1.3, lean: 0.8 },
  keys: ({ side }) => ({
    ready: together(arms((way) => armAt(way, -0.2, 0.9)), pans((way) => ({ turn: [0, 0, way * 0.2], glow: 0.8 })), { root: { turn: [0.5, side * 0.2, 0], shift: [0, -0.3, 0] }, ledger: { turn: [0, -0.35, 0], glow: 0.7 } }),
    strike: together(arms((way) => armAt(way, -0.75, 0.9, 1.15)), pans((way) => ({ turn: [0, 0, way * 0.75], glow: 1.6 })), { root: { turn: [0.65, side * -0.2, 0], shift: [0, -0.9, 0], stretch: [1.08, 0.92, 1.08] }, hat: { shift: [0, 0.7, 0] } }),
  }),
}

const stamp: Motion = {
  swing: 0.1,
  impact: { colour: '#ffc93c', height: 3.6, width: 1.1 },
  keys: ({ isLast }) => ({
    ready: together({ armRight: armAt(1, 1.25, 0.5, 1.1), armLeft: armAt(-1, isLast ? 1.25 : -0.3, 0.3), panRight: { turn: [0, 0, -1.25], glow: 1.2 }, panLeft: { turn: [0, 0, isLast ? 1.25 : -0.3] }, root: { turn: [-0.2, -0.3, 0], shift: [0, isLast ? 1.6 : 0.6, 0] }, hat: { shift: [0, 0.4, 0] } }),
    strike: together({ armRight: armAt(1, -0.75, 1.1, 1.2), armLeft: armAt(-1, isLast ? -0.75 : 0.35, isLast ? 0.6 : -0.3), panRight: { turn: [0, 0, 0.75], glow: 1.8 }, panLeft: { turn: [0, 0, isLast ? -0.75 : 0.35] }, root: { turn: [0.3, 0.2, 0], shift: [0, -0.7, 0], stretch: isLast ? [1.35, 0.72, 1.35] : [1.15, 0.88, 1.15] }, hat: { shift: [0, isLast ? 1.4 : 0.5, 0] } }),
  }),
}

const confiscate: Motion = {
  swing: 0.09,
  recover: 0.5,
  impact: { colour: '#f4f0ff', height: 2.4, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(arms((way) => armAt(way, 0.2, 0.75, 1.2)), pans((way) => ({ turn: [0, 0, way * -0.2], glow: 1 })), { root: { turn: [-0.1, side * 0.2, 0], shift: [0, 0.3, -0.8] }, ledger: { turn: [0, -0.9, 0], glow: 1.4 } }),
    strike: together(arms((way) => armAt(way, -0.15, 1.9, 1.25)), pans((way) => ({ turn: [0, 0, way * 0.15], glow: 1.4 })), { root: { turn: [0.4, side * -0.15, 0], shift: [0, -0.2, 0.9], stretch: [0.95, 0.95, 1.2] }, hat: { turn: [0.4, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    armLeft: { at: [-1.3, 6, 0] },
    armRight: { at: [1.3, 6, 0] },
    panLeft: { at: [-4.1, 5.45, 1.2], on: 'armLeft' },
    panRight: { at: [4.1, 5.45, 1.2], on: 'armRight' },
    ledger: { at: [-1.1, 7.65, 0.9] },
    hat: { at: [0, 8.9, -0.25] },
  },
  motions: { scales, ledgerLines, audit, stamp, confiscate },
  impact: { colour: '#ffc93c', glow: 1.4, height: 2.4, width: 0.9 },
  stride: (beat) => ({
    armLeft: { turn: [wave(beat, 2) * 0.14, 0, 0] },
    armRight: { turn: [-wave(beat, 2) * 0.14, 0, 0] },
    root: { turn: [0, 0, wave(beat, 2) * 0.06] },
  }),
  sway: (beat, isTurned) => ({
    armLeft: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.15 : 0.08)] },
    armRight: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.15 : 0.08)] },
    panRight: { turn: [wave(beat, 2) * 0.12, 0, -wave(beat, 4) * 0.08] },
    panLeft: { turn: [wave(beat, 2, 0.5) * 0.12, 0, -wave(beat, 4) * 0.08] },
    hat: { turn: [0, 0, wave(beat, 8) * 0.06] },
  }),
  turning: {
    stagger: (beat) => together({ armLeft: { turn: [wave(beat, 0.5) * 0.15, 0, -0.1 + wave(beat, 0.25) * 0.1] }, panLeft: { turn: [wave(beat, 0.5) * 0.5, 0, wave(beat, 0.25) * 0.5], glow: 2 }, armRight: armAt(1, 0.2, 2.4), root: { turn: [0.2, 0, wave(beat, 1) * 0.14] }, hat: { shift: [0, 0.5, 0], turn: [0, 0, wave(beat, 0.5) * 0.25] }, ledger: { turn: [0, -0.6 + wave(beat, 0.5) * 0.3, 0], glow: 1 } }),
    snap: together(arms((way) => armAt(way, way < 0 ? 1.1 : 0.9, -0.2)), { root: { turn: [-0.3, 0, 0.2], shift: [0, 0.8, 0] }, hat: { shift: [0, 2, 0], turn: [-0.3, 0, 0.3] }, ledger: { turn: [0, -2, 0], glow: 2 } }),
  },
  turned: { ledger: { turn: [0, -0.3, 0], glow: 0.35 }, armLeft: { turn: [0, 0, 0.25] }, hat: { turn: [0, 0, 0.14] } },
  sheds: { panLeft: { throw: [-6, 7, 3], spin: [1.4, 0.5, 1.2], rests: 1.6 } },
}
