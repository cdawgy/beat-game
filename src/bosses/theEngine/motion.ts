import type { Triple } from '../../scene/creatures/parts'
import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'

const pistonCount = 6
const pistonAt = 3.2
const heart = 4.6
const halfStep = Math.PI / 12

const angleOf = (index: number) => (index / pistonCount) * Math.PI * 2

const pistons = (reach: (index: number) => number, spin = 0, glow: (index: number) => number = () => 0): Keys =>
  Object.fromEntries(
    Array.from({ length: pistonCount }, (_, index) => {
      const angle = angleOf(index)
      const out = pistonAt + reach(index)
      const shift: Triple = [Math.sin(angle - spin) * out - Math.sin(angle) * pistonAt, Math.cos(angle - spin) * out - Math.cos(angle) * pistonAt, 0]
      return [`piston${index}`, { shift, turn: [0, 0, spin] as Triple, glow: glow(index) }]
    }),
  )
const allPistons = (reach: number, spin = 0, glow = 0) => pistons(() => reach, spin, () => glow)
const core = (size: number, glow = 0, tilt = 0): Keys => ({ core: { stretch: [size, size, size], turn: [0, tilt, 0], glow } })
const rim = (size: number, spin = 0, glow = 0): Keys => ({ rim: { stretch: [size, size, 1], turn: [0, 0, spin], glow } })

const wheel: Motion = {
  swing: 0.1,
  recover: 0.5,
  faces: 'nothing',
  impact: { height: 4, width: 0.6, lean: 0.1 },
  keys: ({ note }) => ({
    ready: together(allPistons(-1.1, -halfStep), rim(0.9, -halfStep), core(0.9), { root: { turn: [0, note * 0.17 - 0.2, 0] }, crown: { shift: [0, -0.4, 0] } }),
    strike: together(allPistons(1.1, halfStep, 0.8), rim(1.08, halfStep, 0.3), core(1.15, 0.2), { root: { turn: [0, note * 0.17 + 0.2, 0] }, crown: { shift: [0, 0.4, 0] } }),
  }),
}

const pistonSlam: Motion = {
  swing: 0.1,
  recover: 0.5,
  impact: { height: 3, width: 1.1 },
  keys: ({ note, side, isTurned }) => {
    const set = isTurned ? 0 : note % 2
    const isUsed = (index: number) => index % 2 === set
    return {
      ready: together(pistons((index) => (isUsed(index) ? -1.5 : 0.2), 0, (index) => (isUsed(index) ? 1.2 : 0)), core(1.1), { root: { shift: [0, 1, 0], turn: [-0.08, 0, side * 0.1] } }),
      strike: together(pistons((index) => (isUsed(index) ? 2.1 : -0.3), 0, (index) => (isUsed(index) ? 0.8 : 0)), core(0.9), { root: { shift: [0, -0.3, 0], turn: [0.14, 0, side * -0.1], stretch: [1.08, 0.92, 1.08] } }),
    }
  },
}

const ironStars: Motion = {
  swing: 0.09,
  recover: 0.5,
  faces: 'nothing',
  impact: { colour: '#ffd080', height: 3, width: 0.9 },
  keys: ({ note }) => ({
    ready: together(core(1.4, 0.15), rim(0.85, -halfStep), allPistons(-0.8), { root: { stretch: [0.94, 1.06, 0.94] }, crown: { stretch: [0.85, 0.85, 0.85] }, eyes: { stretch: [1.2, 0.5, 1] } }),
    strike: together(core(0.9, 0.6), rim(1.5, halfStep * (note % 2 ? -1 : 1), 0.8), allPistons(0.9, 0, 0.4), { crown: { shift: [0, 0.8, 0], stretch: [1.25, 1.25, 1.25] }, eyes: { stretch: [1.3, 1.6, 1], glow: 0.4 } }),
  }),
}

const gears: Motion = {
  swing: 0.12,
  recover: 0.6,
  faces: 'nothing',
  impact: { colour: '#ffd080', height: 2.4, width: 0.8, lean: 0.2 },
  keys: ({ note }) => {
    const turned = note * halfStep * 2
    return {
      ready: together(allPistons(-0.3, turned - halfStep * 1.6), rim(1, turned - halfStep * 1.6, -0.2), core(0.85, -0.45, -0.7), { eyes: { shift: [-0.2, 0, 0] }, root: { turn: [0, 0, -0.06] } }),
      strike: together(allPistons(0.5, turned + halfStep, 0.5), rim(1.18, turned + halfStep, 0.5), core(1.15, 0.25, 0.7), { eyes: { shift: [0.2, 0, 0], glow: 0.3 }, root: { turn: [0, 0, 0.08], shift: [0, -0.3, 0] } }),
    }
  },
}

const poundAndSlam: Motion = {
  swing: 0.12,
  recover: 0.5,
  impact: { height: 3.4, width: 1.3, lean: 0.4 },
  keys: ({ note, side }) =>
    note % 2
      ? {
          ready: together(allPistons(-1), core(1.25, 0.15), { root: { shift: [0, 1.9, 0], turn: [-0.14, 0, 0] }, stand: { shift: [0, 0.5, 0] }, crown: { shift: [0, 0.5, 0] } }),
          strike: together(allPistons(0.7), core(0.9, 0.35), { root: { shift: [0, -0.35, 0], turn: [0.1, 0, 0], stretch: [1.22, 0.8, 1.22] }, crown: { shift: [0, -0.5, 0] } }),
        }
      : {
          ready: together(pistons((index) => (index % 2 ? 0 : -1.5), 0, (index) => (index % 2 ? 0 : 1)), { root: { shift: [0, 0.8, 0], turn: [-0.1, side * 0.2, 0] } }),
          strike: together(pistons((index) => (index % 2 ? -0.2 : 2), 0, (index) => (index % 2 ? 0 : 0.8)), core(1.15, 0.2), { root: { shift: [0, -0.2, 0], turn: [0.16, side * -0.2, 0] } }),
        },
}

const broken = [1, 3, 5]

export const rig: Rig = {
  joints: {
    core: { at: [0, heart, 0.2] },
    eyes: { at: [0, heart, 1.05] },
    rim: { at: [0, heart, -0.4] },
    crown: { at: [0, heart + 4, -0.3] },
    stand: { at: [0, 1.4, -0.4] },
    ...Object.fromEntries(Array.from({ length: pistonCount }, (_, index) => [`piston${index}`, { at: [Math.sin(angleOf(index)) * pistonAt, heart + Math.cos(angleOf(index)) * pistonAt, -0.3] as Triple }])),
  },
  motions: { wheel, pistons: pistonSlam, ironStars, gears, poundAndSlam },
  impact: { colour: '#fff0c0', glow: 1.6, height: 3, width: 0.9, lean: 0.2 },
  stride: (beat, isTurned) => (isTurned ? { root: { turn: [0, 0, wave(beat, 2) * 0.14], shift: [0, Math.abs(wave(beat, 2)) * 0.5, 0] } } : {}),
  sway: (beat, isTurned) => together(core(1 + wave(beat, 1) * 0.05), {
    rim: { turn: [0, 0, Math.floor(beat) * (isTurned ? halfStep / 2 : halfStep)] },
    crown: { shift: [0, wave(beat, 4) * 0.2, 0] },
    eyes: { shift: [wave(beat, 8) * 0.12, 0, 0] },
  }),
  turning: {
    stagger: (beat) => together(pistons((index) => wave(beat, 0.5, index * 0.12) * 0.7, wave(beat, 2) * 0.3, (index) => (broken.includes(index) ? 1.6 : 0)), core(1.25 + wave(beat, 0.25) * 0.1, 0.25), { root: { turn: [0, 0, wave(beat, 1) * 0.14] }, crown: { turn: [0, 0, wave(beat, 0.5) * 0.25] } }),
    snap: together(allPistons(1.6), core(1.5, 0.4), rim(1.3), { root: { shift: [0, 1.4, 0], turn: [0, 0, 0.3] }, crown: { shift: [0, 1, 0] } }),
  },
  turned: { root: { turn: [0, 0, 0.16] }, core: { glow: 0.1 }, crown: { turn: [0, 0, -0.28], shift: [0.3, -0.3, 0] } },
  sheds: {
    piston1: { throw: [7, 6, 2], spin: [1, 2, -3], rests: 0.5 },
    piston3: { throw: [2, 5, 6], spin: [3, 0, 1], rests: 0.5 },
    piston5: { throw: [-7, 6, 2], spin: [1, -2, 3], rests: 0.5 },
  },
}
