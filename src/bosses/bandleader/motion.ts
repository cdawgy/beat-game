import { eachSide, gone, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import { bearing } from '../../world/strikeShapes'
import { spotBearing, spotDistance } from './rules'

type Arm = { lift: number; yaw?: number; tip?: number; long?: number; glow?: number }

const arm = (side: 1 | -1, { lift, yaw = 0, tip = 0, long = 1, glow = 0 }: Arm) => ({ turn: [tip, -side * yaw, side * lift] as [number, number, number], stretch: [long, long, long] as [number, number, number], glow })
const upper = (pose: Arm): Keys => eachSide('armUpper', (side) => arm(side, pose))
const lower = (pose: Arm): Keys => eachSide('armLower', (side) => arm(side, pose))
const band = (lean: number, forward = 0, size = 1, glow = 0): Keys => eachSide('band', (side) => ({ turn: [lean, side * -forward * 0.2, 0], shift: [0, 0, forward], stretch: [size, size, size], glow }))

const followSpots: Motion = {
  swing: 0.1,
  recover: 0.6,
  faces: 'start',
  impact: { colour: '#ff5a6a', glow: 1.4, height: 3, width: 0.6 },
  keys: ({ note, notes, attack: { aim, target, notes: called } }) => {
    const from = called[0].shapes[0].centre
    const toAim = bearing(from, target) - aim
    const stance = Math.atan2(Math.sin(toAim), Math.cos(toAim))
    const held = (isStriking: boolean): Keys => {
      const pointing = (spot: number, side: 1 | -1) => {
        const along = spotDistance(spot, note, notes) / 13
        const swung = spotBearing(0, spot) + (along < 0 ? Math.PI : 0) + stance
        const yaw = Math.atan2(Math.sin(swung - (side * Math.PI) / 2), Math.cos(swung - (side * Math.PI) / 2)) * -side
        return arm(side, isStriking ? { lift: -0.75 + Math.abs(along) * 0.35, yaw: yaw * 0.75, long: 1.35, glow: 1.2 } : { lift: 0.55, yaw: yaw * 0.4, long: 1.1 })
      }
      return { armUpperRight: pointing(0, 1), armUpperLeft: pointing(1, -1), armLowerRight: pointing(2, 1), armLowerLeft: arm(-1, { lift: -1.1, long: 1.15 }) }
    }
    return {
      ready: together(held(false), { head: { turn: [-0.2, 0, 0] }, root: { turn: [-0.15, 0, 0], shift: [0, 0.7, 0] } }),
      strike: together(held(true), { head: { turn: [0.3, 0, 0] }, root: { turn: [0.18, (note % 2 ? 1 : -1) * 0.15, 0] } }),
    }
  },
}

const downbeat: Motion = {
  swing: 0.08,
  faces: 'start',
  impact: { colour: '#ffd880', height: 2.6, width: 0.5, lean: 0.9 },
  keys: ({ note, shapes: [{ heading }], attack: { aim } }) => {
    const swung = Math.atan2(heading.x, heading.z) - aim
    const aside = Math.atan2(Math.sin(swung), Math.cos(swung))
    const side = note % 2 ? 1 : -1
    const cutting = `${note % 4 === 1 || note % 4 === 2 ? 'armUpper' : 'armLower'}${side > 0 ? 'Right' : 'Left'}`
    const raised = together(upper({ lift: 0.5, long: 1.1 }), lower({ lift: 1.25, long: 1.1 }))
    return {
      ready: together(raised, { root: { turn: [-0.2, aside, 0], shift: [0, 0.8, 0] }, head: { turn: [-0.25, 0, 0] } }),
      strike: together(raised, { [cutting]: arm(side, { lift: -1.1, yaw: 1.3, long: 1.6, glow: 1.4 }), root: { turn: [0.3, aside, side * 0.08], shift: [0, -0.2, 0] }, head: { turn: [0.25, 0, side * -0.15] } }),
    }
  },
}

const trumpetsPlease: Motion = {
  swing: 0.14,
  faces: 'start',
  impact: { colour: '#7ab0ff', height: 2.8, width: 0.8 },
  keys: ({ side }) => ({
    ready: together(band(-0.25, -0.5, 1.1), upper({ lift: 0.25, yaw: 0.3 }), lower({ lift: 0.5, yaw: -0.9, tip: -0.4 }), { root: { turn: [0, side * 0.95, 0] }, head: { turn: [0, side * 0.6, 0] } }),
    strike: together(band(0.6, 2.2, 1.45, 1.6), upper({ lift: 0.7, long: 1.2 }), lower({ lift: -0.3, yaw: 1.4, long: 1.35 }), { root: { turn: [0.2, side * -0.2, 0], stretch: [1.08, 0.94, 1.08] }, head: { turn: [0.2, side * -0.3, 0] } }),
  }),
}

const drumBreak: Motion = {
  swing: 0.07,
  recover: 0.4,
  hop: 0.5,
  impact: { colour: '#ffd880', height: 2.4, width: 1 },
  keys: ({ side, isLast }) => ({
    ready: together(lower({ lift: 0.3, yaw: 1.2 }), { [side > 0 ? 'armLowerRight' : 'armLowerLeft']: { turn: [-1.1, 0, side * 0.5] }, root: { turn: [-0.1, side * -0.25, side * 0.1], shift: [0, isLast ? 1.6 : 0, 0] } }, upper({ lift: isLast ? 0.7 : 0, long: 1.1 }), band(-0.15)),
    strike: together(lower({ lift: -0.85, yaw: 1.25, long: 1.35, glow: 1 }), upper({ lift: isLast ? -0.9 : -0.25, long: isLast ? 1.35 : 1 }), band(0.35, 0.4), { root: { turn: [0.22, side * 0.25, side * -0.1], stretch: isLast ? [1.3, 0.72, 1.3] : [1.08, 0.9, 1.08] }, head: { turn: [0.35, 0, 0] } }),
  }),
}

const cuttingContest: Motion = {
  swing: 0.1,
  recover: 0.4,
  hop: 1.6,
  impact: { colour: '#ffd880', glow: 1.6, height: 3, width: 0.7 },
  keys: ({ side, shapes: [{ shape }] }) => {
    const crossed = together(upper({ lift: -0.2, yaw: 2.1 }), lower({ lift: 0.45, yaw: 2 }))
    return shape === 'circle'
      ? {
          ready: together(crossed, { root: { turn: [-0.3, side * 0.3, 0], stretch: [1.05, 0.88, 1.05] }, head: { turn: [0.2, 0, 0] } }),
          strike: together(upper({ lift: -0.7, long: 1.3 }), lower({ lift: -0.6, long: 1.3, glow: 1 }), { root: { turn: [0.2, 0, 0], stretch: [1.25, 0.75, 1.25] } }),
        }
      : {
          ready: together(crossed, { root: { turn: [-0.15, side * -0.7, 0], shift: [0, 0, -1] } }),
          strike: together(upper({ lift: -0.85, yaw: 1.5, long: 1.5, glow: 1.2 }), lower({ lift: -0.2, yaw: 1.45, long: 1.4 }), { root: { turn: [0.5, side * 0.15, 0], shift: [0, -0.3, 1.9], stretch: [0.9, 0.95, 1.2] }, head: { turn: [-0.25, 0, 0] } }),
        }
  },
}

export const rig: Rig = {
  joints: {
    armUpperLeft: { at: [-1.35, 4.95, 0.1] },
    armUpperRight: { at: [1.35, 4.95, 0.1] },
    armLowerLeft: { at: [-1.15, 4.2, 0.2] },
    armLowerRight: { at: [1.15, 4.2, 0.2] },
    head: { at: [0, 5.6, 0] },
    bandLeft: { at: [-3.2, 0, -1.75] },
    bandRight: { at: [3.2, 0, -1.75] },
  },
  motions: { downbeat, followSpots, trumpetsPlease, drumBreak, cuttingContest },
  impact: { colour: '#ffd880', glow: 1.4, height: 2.4, width: 0.7 },
  sway: (beat, isTurned) => ({
    ...eachSide('armUpper', (side) => ({ turn: [wave(beat, 4) * 0.15, 0, side * wave(beat, 2) * 0.12] })),
    ...eachSide('armLower', (side) => ({ turn: [wave(beat, 2) * 0.2, 0, side * wave(beat, 4) * 0.1] })),
    ...eachSide('band', (side) => ({ turn: [0, 0, side * wave(beat, 2) * 0.06] })),
    head: { turn: [0, 0, wave(beat, 4) * (isTurned ? 0.14 : 0.07)] },
  }),
  turning: {
    stagger: (beat) => together(band(-0.3, -1.6 - beat * 0.3, 0.8, -0.3), upper({ lift: -0.9, yaw: -0.3 }), lower({ lift: -0.6 }), { root: { turn: [0.3, wave(beat, 2) * 0.9, 0], shift: [0, -0.5, 0] }, head: { turn: [0.4, 0, wave(beat, 1) * 0.2] } }),
    snap: together(upper({ lift: 0.8, long: 1.35, glow: 1.4 }), lower({ lift: 0.2, long: 1.35, glow: 1.4 }), { root: { turn: [-0.25, 0, 0], shift: [0, 1.2, 0], stretch: [1.15, 1.1, 1.15] }, head: { turn: [-0.35, 0, 0] } }),
  },
  turned: { bandLeft: gone, bandRight: gone },
}
