import { eachSide, together, wave, type Key, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const places = ['Front', 'Middle', 'Back'] as const
const roots = (key: (side: 1 | -1, place: (typeof places)[number]) => Key): Keys => Object.assign({}, ...places.map((place) => eachSide(`root${place}`, (side) => key(side, place))))
const arms = (lift: number, inward = 0, size = 1, glow = 0): Keys => eachSide('arm', (side) => ({ turn: [0, -side * inward, side * lift], stretch: [size, size, size], glow }))
const crowns = (lift: number, forward = 0, shake = 0): Keys => eachSide('crown', (side) => ({ turn: [forward, shake, side * lift] }))
const head = (nod: number, turn = 0, glow = 0): Keys => ({ head: { turn: [nod, turn, 0], glow } })
const heart = (size: number, glow = 0): Keys => ({ heart: { stretch: [size, size, size], glow } })
const gather = (lift: number, reach = 1): Keys => roots((side) => ({ turn: [0, 0, side * lift], stretch: [reach, 1, reach] }))

const rootsClose: Motion = {
  swing: 0.09,
  recover: 0.7,
  faces: 'start',
  impact: { colour: '#a8ffb8', glow: 1.2, height: 2.4, width: 0.8 },
  keys: ({ note, notes, isLast }) => {
    const closed = (note + 1) / Math.max(1, notes)
    const driven = (side: 1 | -1, place: string) => (place === 'Middle' && side > 0) || (place === 'Front' && side < 0) || (place === 'Back' && side > 0)
    const drive = (lift: number, reach: number) => roots((side, place) => (driven(side, place) ? { turn: [0, 0, side * lift], stretch: [reach, 1, reach], glow: lift < 0 ? 0.8 : 0 } : {}))
    return {
      ready: together(drive(0.55, 0.9), arms(0.4, -0.5 + closed * 0.8, 1.15), heart(1.2, 0.8 + closed), head(-0.25), crowns(0.2), { root: { shift: [0, isLast ? 0.6 : 0.1, 0] } }),
      strike: isLast
        ? together(drive(-0.2, 1.3), arms(-0.25, 1.8, 1.35, 0.8), heart(1.7, 2), head(0.4), crowns(-0.2, 0.25), { root: { shift: [0, -0.6, 0], stretch: [1.1, 0.92, 1.1] } })
        : together(drive(-0.18, 1.2), arms(0, closed * 1.4, 1.2), heart(1.35, 1 + closed), head(0.15), { root: { shift: [0, -0.6, 0], turn: [0.06, note % 2 ? 0.06 : -0.06, 0] } }),
    }
  },
}

const spokes: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'nothing',
  impact: { height: 2, width: 0.6, lean: 1.2 },
  keys: ({ note }) => ({
    ready: together(gather(-0.2, 1.15), arms(0.5, -0.4), crowns(0.25), { root: { shift: [0, 1.1, 0], turn: [0, note * 0.5, 0] } }),
    strike: together(gather(0.08, 1.35), arms(-0.1, 0, 1.2), crowns(-0.15), heart(1.2, 0.6), { root: { shift: [0, -0.3, 0], turn: [0, (note + 1) * 0.5, 0] } }),
  }),
}

const drink: Motion = {
  swing: 0.14,
  recover: 0.7,
  impact: { colour: '#a8ffb8', glow: 1.3, height: 2.6, width: 1 },
  keys: ({ isLast }) => ({
    ready: together(heart(isLast ? 1.9 : 1.4, isLast ? 2 : 1), arms(isLast ? 0.75 : 0.35, -0.6), head(-0.45), crowns(0.3, -0.15), { root: { turn: [-0.1, 0, 0], shift: [0, isLast ? 1 : 0.4, 0], stretch: [1.04, 1.04, 1.04] } }),
    strike: together(heart(0.45, 0.2), arms(-0.2, 1.2, 1.1), head(0.4), crowns(-0.25, 0.3), gather(-0.05, 1.15), { root: { turn: [0.14, 0, 0], shift: [0, -0.5, 0], stretch: isLast ? [1.18, 0.86, 1.18] : [1.04, 0.95, 1.04] } }),
  }),
}

const fallingBranches: Motion = {
  swing: 0.09,
  impact: { colour: '#d8ccc0', height: 2.6, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(crowns(0.5, -0.45, side * 0.35), arms(0.55, -0.3), head(-0.4), { root: { turn: [-0.14, 0, side * 0.1], shift: [0, 0.6, 0] } }),
    strike: together(crowns(-0.55, 0.9), arms(-0.35, 0.5), head(0.35), { root: { turn: [0.25, 0, -side * 0.08], shift: [0, -0.4, 0] } }),
  }),
}

const hunger: Motion = {
  swing: 0.08,
  recover: 0.5,
  impact: { height: 2.4, width: 0.8, lean: 0.9 },
  keys: ({ shapes: [{ effect }], side }) =>
    effect === 'dash'
      ? {
          ready: together(gather(0.45, 0.65), arms(0.5, -0.9), head(0.2), { root: { turn: [0.22, 0, 0], shift: [0, -0.6, -1] } }),
          strike: together(roots((way, place) => ({ turn: [place === 'Front' ? -0.5 : 0.35, place === 'Back' ? way * 0.5 : 0, 0], stretch: [1, 1, 1.25] })), arms(-0.1, 1.3, 1.3), head(-0.2, 0, 0.8), crowns(0, 0.4), { root: { turn: [0.3, 0, 0], shift: [0, 0.6, 0.6], stretch: [0.94, 0.94, 1.15] } }),
        }
      : {
          ready: together(gather(0.2, 0.85), arms(0.2, 0.8), heart(0.7), { root: { turn: [0, -side * 0.5, 0], stretch: [0.9, 1.05, 0.9] } }),
          strike: together(gather(-0.15, 1.3), arms(0.3, -0.6, 1.25), heart(1.6, 1.5), crowns(0.3), { root: { turn: [0, side * 0.5, 0], shift: [0, 0.3, 0], stretch: [1.12, 0.94, 1.12] } }),
        },
}

const walking = (beat: number, height: number): Keys => roots((side, place) => {
  const step = wave(beat, 2, (place === 'Middle') !== (side > 0) ? 1 : 0)
  return { turn: [0, step * height, side * Math.max(0, step) * height] }
})

export const rig: Rig = {
  joints: {
    rootFrontLeft: { at: [-0.9, 2.4, 0.45] },
    rootFrontRight: { at: [0.9, 2.4, 0.45] },
    rootMiddleLeft: { at: [-0.9, 2.4, -0.05] },
    rootMiddleRight: { at: [0.9, 2.4, -0.05] },
    rootBackLeft: { at: [-0.9, 2.4, -0.5] },
    rootBackRight: { at: [0.9, 2.4, -0.5] },
    armLeft: { at: [-1.2, 5.8, 0] },
    armRight: { at: [1.2, 5.8, 0] },
    crownLeft: { at: [-0.5, 7.5, -0.4] },
    crownRight: { at: [0.5, 7.5, -0.4] },
    head: { at: [0, 6.9, 0] },
    heart: { at: [0, 4.3, 0.3] },
  },
  motions: { spokes, drink, fallingBranches, rootsClose, hunger },
  impact: { colour: '#a8ffb8', glow: 1.2, height: 2, width: 1 },
  stride: (beat, isTurned) => together(walking(beat, isTurned ? 0.3 : 0.14), { root: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.07 : 0.03)] } }),
  sway: (beat, isTurned) => ({
    crownLeft: { turn: [0, 0, wave(beat, 4) * 0.06] },
    crownRight: { turn: [0, 0, -wave(beat, 4, 0.5) * 0.06] },
    heart: { stretch: [1 + wave(beat, 1) * 0.07, 1 + wave(beat, 1) * 0.07, 1], glow: isTurned ? 0.5 + wave(beat, 1) * 0.4 : 0 },
    head: { turn: [0, wave(beat, 8) * 0.16, 0] },
  }),
  turning: {
    stagger: (beat) => together(gather(0.15 + wave(beat, 0.5) * 0.15), arms(0.6 + wave(beat, 0.5) * 0.3, -0.5), crowns(wave(beat, 0.25) * 0.15, 0, wave(beat, 0.25) * 0.15), head(-0.4, wave(beat, 0.5) * 0.35), heart(1.5, 1 + wave(beat, 0.5)), { root: { turn: [0, 0, wave(beat, 0.5) * 0.12], shift: [0, Math.max(0, wave(beat, 1)) * 0.8, 0] } }),
    snap: together(gather(-0.35, 1.2), arms(0.9, -0.5, 1.25), head(-0.5, 0, 1), heart(2, 2), { root: { shift: [0, 1.8, 0], stretch: [1.08, 1.06, 1.08] } }),
  },
  turned: { ...gather(0.12, 1.15), armLeft: { turn: [-0.35, 0.3, -0.15] }, armRight: { turn: [-0.35, -0.3, 0.15] }, head: { turn: [0.2, 0, 0], glow: 0.5 }, root: { turn: [0.08, 0, 0] } },
  sheds: { crownLeft: { throw: [-7, 7, -3], spin: [1.4, 0.6, 2] }, crownRight: { throw: [7, 7, -3], spin: [1.4, -0.6, -2] } },
}
