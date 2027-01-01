import { together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { onward } from '../../world/strikeShapes'

const gunCount = 9
const middleGun = 4
const gapWidth = 1
const bowFirst = -Math.PI / 2

const everyGun = (key: (index: number) => Keys[string]): Keys => Object.fromEntries(Array.from({ length: gunCount }, (_, index) => [`gun${index}`, key(index)]))
const masts = (turn: Triple, shift: Triple = [0, 0, 0]): Keys => ({ sternMast: { turn, shift }, mainMast: { turn, shift }, bowMast: { turn, shift } })
const isFiring = (index: number, note: number) => Math.abs(index - middleGun + ((note * 3) % 7) - 3) > gapWidth

const broadside: Motion = {
  swing: 0.05,
  recover: 0.5,
  impact: { height: 1.4, width: 0.5, lean: 0.8 },
  keys: ({ note, side }) => ({
    ready: together(everyGun((index) => (isFiring(index, note) ? { shift: [0, 0, 0.55], glow: 1.3 } : { shift: [0, -0.1, -0.9] })), masts([0.06, 0, 0]), { root: { turn: [0.1, 0, side * 0.03] }, widow: { turn: [0, -0.5, 0], shift: [0, 0.6, 0] } }),
    strike: together(everyGun((index) => (isFiring(index, note) ? { shift: [0, 0.1, -1.3], stretch: [1.25, 1.25, 1], glow: 3 } : { shift: [0, -0.1, -0.9] })), masts([0.22, 0, 0]), { root: { turn: [-0.24, 0, -side * 0.05], shift: [0, 0.3, -1.3] }, widow: { turn: [0.3, 0, 0], shift: [0, 1, 0] } }),
  }),
}

const haul: Motion = {
  swing: 0.2,
  recover: 0.7,
  faces: 'start',
  impact: { height: 2.6, width: 0.8, lean: 0.9 },
  keys: ({ shapes, attack: { notes }, isFirst, isLast }) => {
    const { centre } = notes[0].shapes[0]
    const away = Math.atan2(centre.x - shapes[0].centre.x, centre.z - shapes[0].centre.z)
    const beyond = onward(centre, away, isLast ? 6 : 0)
    const landed: Triple = [beyond.x, isLast ? 3.4 : 0.9, beyond.z]
    const sky: Triple = [centre.x, 9, centre.z]
    return {
      ready: together(everyGun(() => ({ shift: [0, 0, -0.8] })), masts([0, 0, isFirst ? 0.05 : 0.2]), { widow: { at: isFirst ? sky : landed, stretch: [1.5, 1.5, 1.5], glow: 0.8 }, root: { turn: [0, bowFirst * (isFirst ? 0.5 : 1), isFirst ? 0.08 : 0.16], shift: [0, 0.4, isFirst ? 0 : -1.5] } }),
      strike: together(everyGun(() => ({ shift: [0, 0, -0.8] })), masts([0, 0, isLast ? -0.35 : 0.05]), { widow: { at: landed, stretch: [1.6, 1.3, 1.6], turn: [0, 2, 0], glow: 1.4 }, root: { turn: [0, bowFirst, isLast ? -0.2 : -0.06], shift: [0, isLast ? -0.3 : 0.2, 0] } }),
    }
  },
}

const mortar: Motion = {
  swing: 0.08,
  keys: ({ side }) => ({
    ready: together(everyGun(() => ({ turn: [-0.5, 0, 0], shift: [0, 0.3, 0], glow: 0.8 })), masts([-0.1, 0, side * 0.06]), { root: { turn: [-0.3, 0, side * 0.08], shift: [0, 0.6, 0] }, widow: { turn: [-0.4, 0, 0], shift: [0, 1.6, 0] } }),
    strike: together(everyGun(() => ({ turn: [-0.7, 0, 0], shift: [0, -0.1, -0.9], glow: 2.5 })), masts([0.25, 0, side * -0.06]), { root: { turn: [-0.05, 0, side * -0.08], shift: [0, -0.7, 0] }, widow: { turn: [0.5, 0, 0], shift: [0, 0.3, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    ...Object.fromEntries(Array.from({ length: gunCount }, (_, index) => [`gun${index}`, { at: [(index - middleGun) * 1.05, 1.7, 1.6] as Triple }])),
    sternMast: { at: [-2.9, 2.6, 0] },
    mainMast: { at: [1.1, 2.6, 0] },
    bowMast: { at: [4.7, 2.6, 0] },
    widow: { at: [7.3, 2.9, 0] },
  },
  motions: { broadside, haul, mortar },
  impact: { colour: '#5cfff0', glow: 1.2, height: 2.4, width: 0.8, lean: 0.5 },
  sway: (beat, isTurned) => ({
    root: { turn: [wave(beat, 4) * 0.05, 0, wave(beat, 8) * 0.05], shift: [0, wave(beat, 4) * 0.2, 0] },
    sternMast: { turn: [wave(beat, 4, 0.6) * 0.05, 0, 0] },
    mainMast: { turn: [wave(beat, 4, 0.8) * 0.05, 0, 0] },
    bowMast: { turn: [wave(beat, 4, 1) * 0.05, 0, 0] },
    widow: { shift: [0, wave(beat, 4) * 0.35, 0], turn: [0, wave(beat, isTurned ? 2 : 8) * 0.3, 0] },
  }),
  turning: {
    stagger: (beat) => together(masts([wave(beat, 0.5) * 0.12, 0, wave(beat, 1) * 0.14]), { root: { turn: [wave(beat, 1) * 0.12, 0, 0.12], shift: [0, -0.4, 0] }, widow: { shift: [0, 2, 0], turn: [-0.4, 0, 0], glow: 1 } }),
    snap: { root: { turn: [0.3, 0, -0.14], shift: [0, 1, 0] }, widow: { shift: [0, 3, 0], stretch: [1.5, 1.7, 1.5], turn: [-0.6, 0, 0] } },
  },
  turned: together(everyGun(() => ({ glow: 0.7 })), { root: { turn: [0, 0, 0.1] }, widow: { glow: 0.5, stretch: [1.25, 1.25, 1.25] } }),
  sheds: { sternMast: { throw: [-3, 3, -4], spin: [-1.6, 0, 0.5] }, mainMast: { throw: [0, 4, 5], spin: [1.9, 0, 0.3] }, bowMast: { throw: [3, 3, -4], spin: [-1.6, 0, -0.5] } },
}
