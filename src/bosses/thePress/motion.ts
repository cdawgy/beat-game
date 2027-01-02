import type { Triple } from '../../scene/creatures/parts'
import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const steps = [1.9, 0.5, -0.7]
const shut = -2.15

const quarter = Math.PI / 2
const wrapped = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))

const plates = (out: number, forward = 0, up = 0, yaw = 0, glow = 0): Keys => eachSide('plate', (side) => ({ shift: [side * out, up, forward], turn: [0, side * -yaw, 0], glow }))
const arms = (swing: number, forward = 0): Keys => eachSide('arm', (side) => ({ turn: [-forward, 0, side * swing] }))
const heart = (size: number, glow = 0): Keys => ({ heart: { stretch: [size, size, size], glow } })

const clampShut: Motion = {
  swing: 0.09,
  recover: 0.6,
  faces: 'start',
  impact: { height: 3.4, width: 0.8, lean: 0.25 },
  keys: ({ note, isLast, isTurned, shapes: [plate], attack: { aim } }) => {
    const isEndOn = plate.width > plate.length
    const axis = Math.atan2(plate.heading.x, plate.heading.z) + (isEndOn ? 0 : -quarter)
    const yaw = Math.abs(Math.sin(wrapped(axis - aim))) < 0.5 ? quarter : 0
    const out = isLast ? shut : steps[Math.min(note, steps.length - 1)]
    if (isTurned) {
      return {
        ready: together(plates(out + 1.4, 0.7, 0.9), arms(0.35), heart(0.85), { root: { turn: [-0.06, yaw, 0], shift: [0, 0.4, 0] } }),
        strike: together(plates(isLast ? -1.1 : out + 0.6, 0.7, -5.6, 0, 1), arms(-0.5), heart(isLast ? 1.6 : 1.15, isLast ? 2 : 0.6), { root: { turn: [0, yaw, 0], shift: [0, -0.4, 0], stretch: isLast ? [1.08, 0.86, 1.08] : [1, 0.95, 1] } }),
      }
    }
    return {
      ready: together(plates(out + 1.2, isLast ? 1.3 : 0, 0.3, 0.35), arms(0.5), heart(0.85), { root: { turn: [-0.07, yaw, 0] }, head: { turn: [-0.15, 0, 0] } }),
      strike: together(plates(out, isLast ? 1.8 : Math.max(0, 1 - out), 0, -0.08, isLast ? 1.4 : 0.3), arms(out < 0 ? -0.35 : 0.2), heart(isLast ? 1.75 : 1.1, isLast ? 2.2 : 0.4), { root: { turn: [0.06, yaw, isLast ? 0 : 0.02 * (note % 2 ? -1 : 1)], stretch: isLast ? [1.05, 0.9, 1.05] : [1, 0.97, 1] }, head: { turn: [0.2, 0, 0] } }),
    }
  },
}

const stampAndSlam: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { height: 3, width: 1.2, lean: 0.6 },
  keys: ({ side, isTurned }) => {
    const lifted = side < 0 ? 'legLeft' : 'legRight'
    const rattle = (turn: number): Keys => eachSide('plate', (way) => ({ turn: [turn, 0, way * turn * 0.6], shift: [0, isTurned ? turn * 2 : 0, 0] }))
    return {
      ready: together(rattle(-0.15), arms(0.4), heart(0.9), { [lifted]: { shift: [0, 1.5, 0.5], turn: [-0.6, 0, 0] }, root: { turn: [-0.1, 0, side * 0.16], shift: [0, 0.6, 0] } }),
      strike: together(rattle(0.22), arms(-0.15), heart(1.25, 1), { [lifted]: { shift: [0, -0.1, 0.35], stretch: [1.25, 0.85, 1.25] }, root: { turn: [0.1, 0, side * -0.05], stretch: [1.08, 0.88, 1.08] }, head: { turn: [0.25, 0, 0] } }),
    }
  },
}

const lid: Keys = eachSide('plate', (side) => ({ shift: [side * -1.5, 4.9, -0.7] as Triple, turn: [0, 0, side * quarter] as Triple }))

export const rig: Rig = {
  joints: {
    plateLeft: { at: [-3.3, 3.4, 0.7] },
    plateRight: { at: [3.3, 3.4, 0.7] },
    armLeft: { at: [-2.2, 6.1, -0.7] },
    armRight: { at: [2.2, 6.1, -0.7] },
    heart: { at: [0, 3.5, 0.15] },
    head: { at: [0, 4.7, 0.1] },
    chimneys: { at: [0, 7.6, -0.9] },
    legLeft: { at: [-1.1, 2.8, -0.7] },
    legRight: { at: [1.1, 2.8, -0.7] },
  },
  motions: { clamp: clampShut, stampAndSlam },
  impact: { colour: '#ff8a30', glow: 1.6, height: 2.8, width: 0.9, lean: 0.3 },
  stride: (beat) => eachSide('leg', (side) => ({ turn: [side * wave(beat, 2) * 0.3, 0, 0], shift: [0, Math.max(0, side * wave(beat, 2)) * 0.4, 0] })),
  sway: (beat) => together(heart(1 + wave(beat, 1) * 0.07), { head: { turn: [0, wave(beat, 8) * 0.18, 0] }, chimneys: { shift: [0, wave(beat, 2) * 0.12, 0] } }),
  turning: {
    stagger: (beat) => together(eachSide('plate', (side) => ({ shift: [side * (0.6 + wave(beat, 0.5) * 0.4), 1 + beat * 0.5, 0], turn: [0, 0, side * (0.4 + wave(beat, 0.25) * 0.2)] })), arms(0.6), heart(1.2, 1.5), { root: { turn: [0, 0, wave(beat, 1) * 0.1] }, chimneys: { turn: [0, 0, wave(beat, 0.5) * 0.15], glow: 1.5 } }),
    snap: together(lid, arms(2), heart(1.8, 2), { root: { stretch: [1.15, 0.85, 1.15] }, chimneys: { shift: [0, 1.2, 0] }, head: { turn: [-0.4, 0, 0] } }),
  },
  turned: together(lid, arms(1.5), heart(1.15, 0.5)),
  sheds: { chimneys: { throw: [2, 11, -7], spin: [3, 1, 2], rests: 0.8 } },
}
