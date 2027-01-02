import { eachSide, together, wave, type Keys, type Motion, type Rig } from '../../scene/creatures/rig/rig'
import type { Triple } from '../../scene/creatures/parts'
import { cardPlace, turnedCard } from './rules'

const ringAngles = [1.7, 2.65, 3.63, 4.58]
const ringLean = -0.2
const thin = 0.33

const ringPlace = (angle: number): Triple => [Math.sin(angle) * 2.3, 2.6 + Math.sin(angle * 3) * 0.35, Math.cos(angle) * 2.3]

const fans = (open: number, ahead: number, lift = 0, inward = 0): Keys => eachSide('fan', (side) => ({ shift: [side * -inward, lift, ahead], turn: [0, side * open * 0.4, 0], stretch: [open, open, 1] }))
const deck = (lift: number, wide = 1, tilt = 0): Keys => ({ deck: { shift: [0, lift, 0], turn: [tilt, 0, 0], stretch: [wide, wide, 1] } })

const fourCards: Motion = {
  swing: 0.14,
  recover: 0.7,
  faces: 'start',
  impact: { colour: '#ff86d0', glow: 1.4, height: 2.2, width: 0.6, lean: 0.4 },
  keys: ({ note, isTurned, attack: { target, aim, roll } }) => {
    const laid = (upTo: number, isStriking: boolean) => {
      const flipped = new Set(Array.from({ length: upTo + 1 }, (_, earlier) => turnedCard(roll, earlier)))
      return Object.fromEntries(ringAngles.map((angle, card) => {
        const { centre } = cardPlace(target, aim, card)
        const isNow = isStriking && card === turnedCard(roll, note)
        const isShown = flipped.has(card)
        return [`card${card}`, {
          at: [centre.x, isNow ? 0.3 : -0.15, centre.z] as Triple,
          turn: [angle - Math.PI / 2 + (isShown ? Math.PI : 0), Math.PI, Math.PI / 2 - ringLean] as Triple,
          stretch: [5, isTurned ? 3.2 / thin : 3.2, 5] as Triple,
          glow: isNow ? 0.5 : isShown ? -0.25 : -0.55,
        }]
      }))
    }
    return {
      ready: together(laid(note - 1, false), fans(0.5, -0.6, 0.6), deck(0.5), { cane: { turn: [0, 0, -1.9] }, hat: { shift: [0, 0.6, 0], turn: [-0.2, 0, 0] }, root: { turn: [-0.18, 0, 0], shift: [0, 0.8, 0] } }),
      strike: together(laid(note, true), fans(1.3, 0.8, -0.4), deck(-0.2, 1.15), { cane: { turn: [-1.4, 0, -0.4] }, hat: { turn: [0.3, 0, 0] }, root: { turn: [0.3, 0, 0], shift: [0, -0.2, 0] } }),
    }
  },
}

const deal: Motion = {
  swing: 0.09,
  impact: { colour: '#e8e0cc', height: 1.8, width: 0.4, lean: 0.9 },
  keys: ({ side }) => ({
    ready: together(eachSide('fan', (way) => ({ shift: [way * -0.5, 0.2, -1.4], turn: [0, way * 1, 0], stretch: [0.35, 0.35, 1] })), deck(0.4, 0.85), { root: { turn: [-0.16, side * -0.4, 0] }, cane: { turn: [0.5, 0, 0] } }),
    strike: together(eachSide('fan', (way) => ({ shift: [way * 0.3, way === side ? 0.4 : -0.2, way === side ? 2.4 : 0.9], turn: [way === side ? 1.2 : 0.3, way * -0.5, 0], stretch: [1.5, 1.5, 1], glow: 0.8 })), deck(0, 1.1), { root: { turn: [0.24, side * 0.4, 0] }, hat: { turn: [0.2, 0, side * 0.2] } }),
  }),
}

const threeCardTrick: Motion = {
  swing: 0.12,
  faces: 'start',
  impact: { colour: '#ffd76a', height: 2.6, width: 0.7 },
  keys: ({ side, isLast }) => ({
    ready: together(fans(0.8, 0.8, 1.4, side > 0 ? 3.6 : 2.4), deck(0.3), { root: { turn: [-0.2, side * 0.35, 0], shift: [0, isLast ? 1.6 : 0.4, 0] }, hat: { shift: [0, isLast ? 1 : 0.3, 0] } }),
    strike: together(fans(1.5, 1.3, -2, side > 0 ? -0.4 : 1), deck(-0.3, 1.25, wave(side * 0.25) * 0.3), { root: { turn: [0.35, side * -0.35, 0], stretch: isLast ? [1.3, 0.75, 1.3] : [1.08, 0.92, 1.08] }, cane: { turn: [-0.8, 0, -0.5] } }),
  }),
}

const fold: Motion = {
  swing: 0.08,
  recover: 0.4,
  keys: () => ({
    ready: together(fans(0.4, -0.8), { root: { turn: [-0.12, 1.4, 0], stretch: [1, 1.15, 1] }, hat: { shift: [0, 0.5, 0] }, cane: { turn: [0, 0, -1] } }),
    strike: together(fans(0.5, -1.4, 0, -0.5), { root: { turn: [0.55, 0, 0], stretch: [0.9, 0.85, 2] }, hat: { turn: [-0.5, 0, 0], shift: [0, 0, -0.8] }, cane: { turn: [1.5, 0, 0] } }),
  }),
}

export const rig: Rig = {
  joints: {
    fanLeft: { at: [-3.15, 4.15, 0.65] },
    fanRight: { at: [3.15, 4.15, 0.65] },
    deck: { at: [0, 4.7, -1.35] },
    hat: { at: [0, 6.85, -0.4] },
    cane: { at: [-3.15, 4.15, 0.65] },
    ...Object.fromEntries(ringAngles.map((angle, card) => [`card${card}`, { at: ringPlace(angle) }])),
  },
  motions: { deal, threeCardTrick, fourCards, fold },
  impact: { colour: '#e8e0cc', glow: 1.3, height: 2, width: 0.6 },
  sway: (beat) => ({
    ...Object.fromEntries(ringAngles.map((_, card) => [`card${card}`, { shift: [0, wave(beat, 4, card) * 0.25, 0] as Triple }])),
    ...eachSide('fan', (side) => ({ turn: [0, 0, side * wave(beat, 4) * 0.12] })),
    cane: { turn: [0, 0, wave(beat, 4) * 0.15] },
  }),
  turning: {
    stagger: (beat) => together(fans(1.4, 0, 0.8), deck(0.8, 1.35 + wave(beat, 0.5) * 0.1), { deck: { turn: [0, 0, wave(beat, 1) * 0.4], glow: 0.8 }, hat: { shift: [0, 0.8, 0], turn: [0, beat * 2, 0] }, root: { turn: [0.15, wave(beat, 1) * 0.4, wave(beat, 0.5) * 0.1] } }),
    snap: together(fans(1.6, -0.5, 1.2), { deck: { stretch: [1.6, 1.6, 1], glow: 1.4 }, hat: { shift: [0, 1.6, 0] }, root: { turn: [-0.2, 1.4, 0], stretch: [1.2, 1.1, 1.2] } }),
  },
  turned: { root: { stretch: [thin, 1, 1] } },
  sheds: { deck: { throw: [-5, 7, -7], spin: [3, 2, 2.5] } },
}
