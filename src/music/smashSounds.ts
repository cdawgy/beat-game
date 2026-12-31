import { realms, type RealmId } from '../world/realms'
import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'
import { around, either, fading, pick, rippling } from './voiceTools'

const secondsBetweenShards = 0.035

const splinteringWood = (): Sound[] => [
  { s: 'warDrumMuted', n: either(3), speed: around(1.35), gain: 0.6, ...fading(0.2) },
  { s: 'drumRim', n: either(3), speed: around(0.62), gain: 0.6, ...fading(0.16) },
  { s: 'woodblock', n: 0, speed: around(0.6), gain: 0.42, ...fading(0.12) },
  { s: 'whipCrack', n: either(2), speed: around(0.75), hcutoff: 400, gain: 0.4, ...fading(0.14) },
  { s: 'woodblock', n: 1, speed: around(0.85), wait: secondsBetweenShards * 2, gain: 0.26, ...fading(0.08) },
  { s: 'shakerSlap', n: either(2), speed: around(0.6), wait: secondsBetweenShards, gain: 0.35, ...fading(0.2) },
]

const breakingIce = (): Sound[] => [
  { s: 'hatTight', n: either(5), speed: around(0.8), gain: 0.4, ...fading(0.07) },
  { s: 'drumRim', n: 1, speed: around(1.5), hcutoff: 900, gain: 0.45, ...fading(0.08) },
  ...rippling([[93, 88, 100], [100, 93, 88], [88, 96, 93]][either(3)], secondsBetweenShards, { s: 'glockenspiel', gain: 0.32, ...fading(0.22) }),
  { s: 'fingerCymbal', speed: around(1.5), wait: secondsBetweenShards, gain: 0.2, ...fading(0.25) },
  { s: 'shaker', n: either(4), speed: around(1.3), wait: secondsBetweenShards, gain: 0.35, ...fading(0.16) },
]

const breakingPottery = (): Sound[] => [
  { s: 'conga', n: either(4), speed: around(1.3), gain: 0.5, ...fading(0.12) },
  { s: 'rimClick', n: either(3), speed: around(0.7), gain: 0.5, ...fading(0.09) },
  { s: 'marimba', note: pick([76, 81, 84], either(3)), gain: 0.4, ...fading(0.1) },
  ...[1, 2.4, 3.4].map((moment) => ({ s: 'woodblock', n: either(2), speed: around(1.5, 0.2), wait: moment * secondsBetweenShards, gain: 0.24, ...fading(0.05) })),
  { s: 'cabasa', n: either(2), speed: around(0.75), wait: secondsBetweenShards, gain: 0.35, ...fading(0.18) },
]

const burstingMushroom = (): Sound[] => [
  { s: 'bongo', n: either(3), speed: around(0.7), gain: 0.6, ...fading(0.16) },
  { s: 'sine', note: 69, penv: -14, pdecay: 0.09, gain: 0.35, ...fading(0.14) },
  { s: 'pink', bandf: 750, bandq: 0.8, gain: 0.6, ...fading(0.13) },
  ...rippling([81, 88], secondsBetweenShards * 1.5, { s: 'vibraphone', gain: 0.2, ...fading(0.22) }),
]

const burstingLava = (): Sound[] => [
  { s: 'giantDrum', n: either(3), speed: around(1.25), gain: 0.55, ...fading(0.25) },
  { s: 'brakeDrum', n: either(2), speed: around(0.65), gain: 0.22, ...fading(0.12) },
  { s: 'brown', cutoff: 1100, gain: 0.7, ...fading(0.24) },
  { s: 'cabasa', n: either(2), speed: around(0.5), wait: secondsBetweenShards, gain: 0.45, ...fading(0.3) },
]

const tearingPaper = (): Sound[] => [
  { s: 'white', bandf: around(3200, 0.15), bandq: 0.9, gain: 0.45, ...fading(0.09) },
  { s: 'white', bandf: around(1900, 0.15), bandq: 1.2, wait: secondsBetweenShards, gain: 0.5, ...fading(0.13) },
  { s: 'cabasa', n: either(2), speed: around(1.4), wait: secondsBetweenShards * 2, gain: 0.4, ...fading(0.1) },
  { s: 'frameDrumSmall', n: either(3), speed: around(1.3), gain: 0.4, ...fading(0.14) },
  { s: 'handChimes', note: pick([79, 83, 88], either(3)), gain: 0.16, wait: secondsBetweenShards * 2, ...fading(0.24) },
]

const shatteringGlass = (): Sound[] => [
  ...rippling([[96, 103, 91, 98], [103, 98, 93, 100], [91, 96, 101, 105]][either(3)], secondsBetweenShards * 0.8, { s: 'glockenspiel', gain: 0.28, ...fading(0.2) }),
  { s: 'fingerCymbal', speed: around(1.9), gain: 0.3, ...fading(0.3) },
  { s: 'triangle', n: either(2), speed: around(1.6), wait: secondsBetweenShards * 2, gain: 0.22, ...fading(0.28) },
  { s: 'white', hcutoff: 5000, gain: 0.3, ...fading(0.1) },
]

const crackingPlaster = (): Sound[] => [
  { s: 'drumRim', n: either(3), speed: around(0.9), gain: 0.6, ...fading(0.1) },
  { s: 'sideStick', speed: around(0.7), wait: secondsBetweenShards, gain: 0.5, ...fading(0.1) },
  { s: 'brown', cutoff: 2400, gain: 0.55, ...fading(0.18) },
  { s: 'pink', bandf: around(1400, 0.2), bandq: 0.7, wait: secondsBetweenShards * 2, gain: 0.45, ...fading(0.2) },
  { s: 'woodblock', n: either(2), speed: around(1.8, 0.2), wait: secondsBetweenShards * 3, gain: 0.22, ...fading(0.06) },
]

const squashingCake = (): Sound[] => [
  { s: 'bongo', n: either(3), speed: around(0.55), gain: 0.55, ...fading(0.18) },
  { s: 'sine', note: 52, penv: 12, pdecay: 0.08, gain: 0.4, ...fading(0.16) },
  { s: 'pink', cutoff: around(900, 0.2), gain: 0.6, ...fading(0.12) },
  { s: 'handClap', n: either(3), speed: around(0.6), cutoff: 1800, wait: secondsBetweenShards, gain: 0.35, ...fading(0.14) },
  { s: 'sine', note: 76, penv: -9, pdecay: 0.05, wait: secondsBetweenShards * 2, gain: 0.18, ...fading(0.08) },
]

const snappingThorns = (): Sound[] => [
  { s: 'whipCrack', n: either(2), speed: around(1.4), gain: 0.4, ...fading(0.09) },
  { s: 'woodblock', n: 1, speed: around(1.2), wait: secondsBetweenShards, gain: 0.34, ...fading(0.06) },
  { s: 'drumRim', n: either(3), speed: around(1.25), wait: secondsBetweenShards * 2.4, gain: 0.36, ...fading(0.06) },
  { s: 'shaker', n: either(4), speed: around(0.7), gain: 0.45, ...fading(0.2) },
  { s: 'harpsichord', note: pick([53, 56, 60], either(3)), wait: secondsBetweenShards, gain: 0.3, ...fading(0.18) },
]

const dentingOilDrum = (): Sound[] => [
  { s: 'brakeDrum', n: either(2), speed: around(0.5), gain: 0.4, ...fading(0.3) },
  { s: 'anvil', n: either(3), speed: around(0.45), gain: 0.16, ...fading(0.2) },
  { s: 'tomLow', n: either(2), speed: around(1.2), gain: 0.55, ...fading(0.18) },
  { s: 'sine', note: 57, penv: 7, pdecay: 0.06, gain: 0.3, ...fading(0.2) },
  { s: 'brakeDrum', n: either(2), speed: around(0.8), wait: secondsBetweenShards * 2.5, gain: 0.18, ...fading(0.12) },
]

const smashingSmokePot = (): Sound[] => [
  { s: 'darbuka', n: either(5), speed: around(0.8), gain: 0.55, ...fading(0.14) },
  { s: 'logDrum', n: either(2), speed: around(1.6), gain: 0.35, ...fading(0.1) },
  { s: 'brown', cutoff: around(1600, 0.2), gain: 0.5, ...fading(0.14) },
  { s: 'rimClick', n: either(3), speed: around(0.85), wait: secondsBetweenShards, gain: 0.4, ...fading(0.08) },
  { s: 'pink', hcutoff: 600, cutoff: 3000, attack: 0.06, decay: 0.3, sustain: 0, release: 0.02, lasts: 0.36, wait: secondsBetweenShards * 2, gain: 0.25 },
]

const splittingCrystal = (): Sound[] => [
  { s: 'triangle', n: 1, speed: around(2.1), hcutoff: 1500, gain: 0.35, ...fading(0.16) },
  { s: 'anvil', n: either(3), speed: around(2.4), hcutoff: 3000, gain: 0.14, ...fading(0.09) },
  ...rippling([[86, 93, 98], [91, 86, 98], [93, 100, 88]][either(3)], secondsBetweenShards * 1.3, { s: 'vibraphone', gain: 0.3, ...fading(0.3) }),
  ...rippling([[105, 100], [103, 108], [108, 103]][either(3)], secondsBetweenShards * 2, { s: 'glockenspiel', gain: 0.2, delay: 0.3, delaytime: 0.16, delayfeedback: 0.35, ...fading(0.2) }),
]

const burstingBarrel = (): Sound[] => [
  { s: 'tomLow', n: either(2), speed: around(0.85), gain: 0.55, ...fading(0.22) },
  { s: 'woodblock', n: 1, speed: around(0.5), gain: 0.4, ...fading(0.1) },
  { s: 'pink', bandf: around(900, 0.2), bandq: 0.6, gain: 0.55, ...fading(0.16) },
  ...rippling([[84, 91, 96], [96, 88, 91], [91, 84, 93]][either(3)], secondsBetweenShards, { s: 'marimba', gain: 0.22, ...fading(0.14) }),
  { s: 'white', hcutoff: 3500, wait: secondsBetweenShards * 2, gain: 0.2, ...fading(0.2) },
]

const topplingLedgers = (): Sound[] => [
  { s: 'frameDrum', n: either(2), speed: around(1.15), gain: 0.55, ...fading(0.14) },
  { s: 'kickDeep', n: either(2), speed: around(1.4), cutoff: 900, gain: 0.4, ...fading(0.12) },
  ...[1.6, 3, 4.2].map((moment, fall) => ({ s: 'frameDrumSmall', n: either(3), speed: around(0.95 - fall * 0.1), cutoff: 2600, wait: moment * secondsBetweenShards, gain: 0.34 - fall * 0.06, ...fading(0.09) })),
  { s: 'white', bandf: around(2600, 0.25), bandq: 0.6, attack: 0.03, decay: 0.22, sustain: 0, release: 0.02, lasts: 0.25, wait: secondsBetweenShards * 2, gain: 0.3 },
]

const spillingBeads = (): Sound[] => [
  { s: 'drumRim', n: either(3), speed: around(1.1), gain: 0.45, ...fading(0.08) },
  { s: 'shakerSlap', n: either(2), speed: around(1.3), gain: 0.4, ...fading(0.16) },
  ...[1, 1.8, 2.5, 3.6, 4.4, 5.8].map((moment, bead) => ({ s: 'woodblock', n: either(2), speed: around(2.4 - bead * 0.12, 0.2), wait: moment * secondsBetweenShards, gain: 0.3 - bead * 0.035, ...fading(0.04) })),
  { s: 'glockenspiel', note: pick([91, 96, 88], either(3)), wait: secondsBetweenShards * 2, gain: 0.16, ...fading(0.14) },
]

const scatteringChips = (): Sound[] => [
  { s: 'rimClick', n: either(3), speed: around(1.35), gain: 0.55, ...fading(0.07) },
  ...[0.8, 1.9, 2.6, 3.9].map((moment, chip) => ({ s: 'rimClick', n: either(3), speed: around(1.8 + chip * 0.14, 0.15), wait: moment * secondsBetweenShards, gain: 0.34 - chip * 0.05, ...fading(0.05) })),
  { s: 'tambourine', n: either(3), speed: around(1.25), gain: 0.3, ...fading(0.18) },
  { s: 'triangle', n: either(2), speed: around(1.9), wait: secondsBetweenShards * 3, gain: 0.14, ...fading(0.2) },
]

const stavingKeg = (): Sound[] => [
  { s: 'frameDrum', n: either(2), speed: around(0.75), gain: 0.6, ...fading(0.22) },
  { s: 'drumRim', n: either(3), speed: around(0.5), gain: 0.55, ...fading(0.18) },
  { s: 'brakeDrum', n: either(2), speed: around(0.6), wait: secondsBetweenShards, gain: 0.18, ...fading(0.14) },
  { s: 'pink', bandf: around(500, 0.2), bandq: 0.7, gain: 0.55, ...fading(0.22) },
  { s: 'white', hcutoff: 2800, attack: 0.04, decay: 0.3, sustain: 0, release: 0.02, lasts: 0.34, wait: secondsBetweenShards * 2, gain: 0.18 },
]

const poppingNeon = (): Sound[] => [
  { s: 'whipCrack', n: either(2), speed: around(1.8), hcutoff: 1200, gain: 0.3, ...fading(0.08) },
  { s: 'sawtooth', note: 57, fmi: 6, fmh: 3.5, distort: 1.5, cutoff: 3200, gain: 0.16, ...fading(0.11) },
  { s: 'square', note: pick([81, 86, 84], either(3)), penv: -18, pdecay: 0.12, gain: 0.1, wait: secondsBetweenShards, ...fading(0.14) },
  ...rippling([[103, 96, 100], [98, 105, 93], [100, 91, 96]][either(3)], secondsBetweenShards, { s: 'glockenspiel', gain: 0.18, ...fading(0.14) }),
  { s: 'white', hcutoff: 6000, wait: secondsBetweenShards, gain: 0.25, ...fading(0.16) },
]

const tippingCandleTable = (): Sound[] => [
  { s: 'logDrum', n: either(2), speed: around(0.8), gain: 0.55, ...fading(0.18) },
  { s: 'woodblock', n: 1, speed: around(0.7), wait: secondsBetweenShards * 2, gain: 0.34, ...fading(0.08) },
  { s: 'fingerCymbal', speed: around(1.2), wait: secondsBetweenShards, gain: 0.2, ...fading(0.3) },
  ...rippling([[93, 98], [96, 91], [100, 95]][either(3)], secondsBetweenShards * 1.6, { s: 'glockenspiel', gain: 0.16, ...fading(0.16) }),
  { s: 'brown', cutoff: 700, attack: 0.05, decay: 0.28, sustain: 0, release: 0.02, lasts: 0.33, wait: secondsBetweenShards * 2, gain: 0.4 },
]

const crumblingClayPot = (): Sound[] => [
  { s: 'darbuka', n: either(3), speed: around(0.62), gain: 0.55, ...fading(0.14) },
  { s: 'rimClick', n: either(3), speed: around(0.55), gain: 0.45, ...fading(0.1) },
  ...[1.1, 2.9, 3.6].map((moment) => ({ s: 'conga', n: either(4), speed: around(2, 0.15), wait: moment * secondsBetweenShards, gain: 0.24, ...fading(0.06) })),
  { s: 'pink', bandf: around(650, 0.2), bandq: 0.9, attack: 0.03, decay: 0.3, sustain: 0, release: 0.02, lasts: 0.33, wait: secondsBetweenShards * 2, gain: 0.45 },
]

const rattlingDryGourd = (): Sound[] => [
  { s: 'woodblock', n: 1, speed: around(0.45), gain: 0.55, ...fading(0.12) },
  { s: 'bongo', n: either(3), speed: around(1.45), gain: 0.35, ...fading(0.09) },
  ...[1, 2.1, 3, 4.6].map((moment, seed) => ({ s: 'shaker', n: either(4), speed: around(1.6 - seed * 0.15), wait: moment * secondsBetweenShards, gain: 0.42 - seed * 0.07, ...fading(0.07) })),
  { s: 'drumRim', n: either(3), speed: around(1.6), wait: secondsBetweenShards, gain: 0.3, ...fading(0.06) },
]

const collapsingTermiteTower = (): Sound[] => [
  { s: 'giantDrum', n: either(3), speed: around(1.6), gain: 0.4, ...fading(0.18) },
  { s: 'brown', cutoff: around(900, 0.2), attack: 0.04, decay: 0.4, sustain: 0, release: 0.02, lasts: 0.44, gain: 0.75 },
  ...[1.4, 2.8, 4.5].map((moment, lump) => ({ s: 'frameDrumSmall', n: either(3), speed: around(0.6 - lump * 0.08), cutoff: 1500, wait: moment * secondsBetweenShards, gain: 0.36 - lump * 0.07, ...fading(0.1) })),
  { s: 'white', bandf: around(1800, 0.2), bandq: 0.7, wait: secondsBetweenShards * 3, gain: 0.2, ...fading(0.2) },
]

const splittingReedBasket = (): Sound[] => [
  { s: 'whipCrack', n: either(2), speed: around(1.1), hcutoff: 800, gain: 0.26, ...fading(0.07) },
  ...[0.5, 1.4, 2, 3.2, 3.9].map((moment, reed) => ({ s: 'drumRim', n: either(3), speed: around(1.7 + reed * 0.12, 0.15), wait: moment * secondsBetweenShards, gain: 0.34 - reed * 0.045, ...fading(0.045) })),
  { s: 'cabasa', n: either(2), speed: around(1.1), gain: 0.45, ...fading(0.2) },
  { s: 'frameDrumSmall', n: either(3), speed: around(1.05), gain: 0.35, ...fading(0.1) },
]

const poppingSeedPod = (): Sound[] => [
  { s: 'sine', note: 64, penv: -19, pdecay: 0.05, gain: 0.4, ...fading(0.09) },
  { s: 'bongo', n: either(3), speed: around(1.1), gain: 0.4, ...fading(0.1) },
  ...rippling([[88, 95, 91], [93, 88, 100], [95, 100, 93]][either(3)], secondsBetweenShards * 1.2, { s: 'vibraphone', gain: 0.2, ...fading(0.28) }),
  { s: 'shakerSlap', n: either(2), speed: around(1.7), wait: secondsBetweenShards, gain: 0.28, ...fading(0.14) },
]

const burstingWovenBasket = (): Sound[] => [
  { s: 'frameDrumSmall', n: either(3), speed: around(0.85), gain: 0.5, ...fading(0.13) },
  ...[0.6, 1.3, 2.4, 2.9].map((moment, strand) => ({ s: 'cabasa', n: 1, speed: around(1.9 - strand * 0.22, 0.12), wait: moment * secondsBetweenShards, gain: 0.34 - strand * 0.05, ...fading(0.05) })),
  { s: 'white', bandf: around(2400, 0.2), bandq: 0.8, attack: 0.02, decay: 0.16, sustain: 0, release: 0.02, lasts: 0.18, gain: 0.3 },
  ...rippling([[81, 86], [84, 79], [88, 83]][either(3)], secondsBetweenShards * 2, { s: 'marimba', gain: 0.18, ...fading(0.16) }),
]

const smashingFruitCrate = (): Sound[] => [
  { s: 'logDrum', n: either(2), speed: around(1.15), gain: 0.55, ...fading(0.09) },
  { s: 'whipCrack', n: either(2), speed: around(0.95), gain: 0.3, ...fading(0.08) },
  { s: 'drumRim', n: either(3), speed: around(0.75), wait: secondsBetweenShards, gain: 0.45, ...fading(0.09) },
  ...[1.8, 3.1, 4.3].map((moment, fruit) => ({ s: 'bongo', n: either(3), speed: around(0.62 + fruit * 0.11), cutoff: 1500, wait: moment * secondsBetweenShards, gain: 0.42 - fruit * 0.09, ...fading(0.09) })),
  { s: 'pink', cutoff: around(700, 0.2), wait: secondsBetweenShards * 2, gain: 0.4, ...fading(0.12) },
]

const burstingFeatherDrum = (): Sound[] => [
  { s: 'tomHigh', n: either(2), speed: around(0.8), gain: 0.55, ...fading(0.16) },
  { s: 'darbuka', n: either(5), speed: around(1.35), wait: secondsBetweenShards, gain: 0.3, ...fading(0.07) },
  { s: 'pink', hcutoff: 1800, attack: 0.05, decay: 0.3, sustain: 0, release: 0.02, lasts: 0.36, wait: secondsBetweenShards, gain: 0.3 },
  ...[1.5, 2.7, 4.1].map((moment, plume) => ({ s: 'tambourine', n: either(3), speed: around(1.5 + plume * 0.2), wait: moment * secondsBetweenShards, gain: 0.22 - plume * 0.05, ...fading(0.08) })),
  { s: 'handChimes', note: pick([84, 87, 91], either(3)), wait: secondsBetweenShards * 2, gain: 0.14, ...fading(0.25) },
]

const shatteringPaintedPot = (): Sound[] => [
  { s: 'darbuka', n: either(3), speed: around(1.05), gain: 0.5, ...fading(0.1) },
  { s: 'white', hcutoff: 2600, gain: 0.3, ...fading(0.06) },
  ...[0.7, 1.6, 2.1, 3.3, 4].map((moment, shard) => ({ s: 'rimClick', n: either(3), speed: around(1.15 + shard * 0.19, 0.18), wait: moment * secondsBetweenShards, gain: 0.34 - shard * 0.045, ...fading(0.05) })),
  { s: 'glockenspiel', note: pick([88, 93, 86], either(3)), wait: secondsBetweenShards, gain: 0.18, ...fading(0.12) },
  { s: 'frameDrumSmall', n: either(3), speed: around(0.95), cutoff: 2000, wait: secondsBetweenShards * 2.5, gain: 0.32, ...fading(0.14) },
]

const crackingSunstone = (): Sound[] => [
  { s: 'brakeDrum', n: either(2), speed: around(1.7), hcutoff: 700, gain: 0.3, ...fading(0.12) },
  { s: 'sideStick', speed: around(0.95), gain: 0.55, ...fading(0.08) },
  { s: 'brown', cutoff: around(1400, 0.2), gain: 0.45, ...fading(0.13) },
  ...rippling([[81, 88, 93], [84, 91, 96], [88, 93, 100]][either(3)], secondsBetweenShards * 1.4, { s: 'handChimes', gain: 0.22, ...fading(0.3) }),
  { s: 'gong', speed: around(3), wait: secondsBetweenShards, gain: 0.14, ...fading(0.35) },
]

const burstingSnowLantern = (): Sound[] => [
  { s: 'pink', bandf: around(1100, 0.2), bandq: 0.6, attack: 0.02, decay: 0.22, sustain: 0, release: 0.02, lasts: 0.25, gain: 0.5 },
  { s: 'frameDrumSmall', n: either(3), speed: around(0.8), cutoff: 1800, gain: 0.45, ...fading(0.12) },
  ...rippling([[98, 91, 86], [93, 86, 81], [96, 89, 84]][either(3)], secondsBetweenShards, { s: 'glockenspiel', gain: 0.22, ...fading(0.18) }),
  { s: 'white', hcutoff: 4500, wait: secondsBetweenShards * 2, gain: 0.18, ...fading(0.14) },
]

const splittingFrozenCrate = (): Sound[] => [
  { s: 'logDrum', n: either(2), speed: around(0.95), gain: 0.55, ...fading(0.1) },
  { s: 'whipCrack', n: either(2), speed: around(1.25), hcutoff: 700, gain: 0.3, ...fading(0.07) },
  ...[0.9, 2.2, 3.1].map((moment, plank) => ({ s: 'woodblock', n: 1, speed: around(0.75 + plank * 0.2), wait: moment * secondsBetweenShards, gain: 0.32 - plank * 0.07, ...fading(0.06) })),
  { s: 'brakeDrum', n: either(2), speed: around(1.9), hcutoff: 1600, gain: 0.14, ...fading(0.1) },
  { s: 'hatTight', n: either(5), speed: around(0.6), wait: secondsBetweenShards, gain: 0.35, ...fading(0.09) },
]

const burstingPineCone = (): Sound[] => [
  { s: 'tomLow', n: either(2), speed: around(1.25), gain: 0.45, ...fading(0.14) },
  { s: 'darbuka', n: either(3), speed: around(0.7), gain: 0.4, ...fading(0.1) },
  ...[0.6, 1.2, 2.1, 2.6, 3.7, 5].map((moment, scale) => ({ s: 'rimClick', n: either(3), speed: around(0.95 - scale * 0.07, 0.2), wait: moment * secondsBetweenShards, gain: 0.34 - scale * 0.04, ...fading(0.05) })),
  { s: 'shaker', n: either(4), speed: around(0.55), wait: secondsBetweenShards, gain: 0.45, ...fading(0.24) },
  { s: 'brown', cutoff: 1300, gain: 0.4, ...fading(0.12) },
]

const shatteringFrostFlower = (): Sound[] => [
  ...rippling([[88, 93, 100, 105], [91, 96, 100, 103], [86, 93, 98, 105]][either(3)], secondsBetweenShards * 0.7, { s: 'handChimes', gain: 0.18, ...fading(0.22) }),
  { s: 'triangle', n: either(2), speed: around(2.3), gain: 0.24, ...fading(0.14) },
  { s: 'white', hcutoff: 6500, gain: 0.3, ...fading(0.07) },
  { s: 'sideStick', speed: around(1.8), wait: secondsBetweenShards, gain: 0.35, ...fading(0.05) },
]

const crackingIceUrn = (): Sound[] => [
  { s: 'conga', n: either(4), speed: around(0.75), gain: 0.55, ...fading(0.14) },
  { s: 'drumRim', n: either(3), speed: around(1.15), hcutoff: 500, gain: 0.45, ...fading(0.09) },
  { s: 'sine', note: 74, penv: -12, pdecay: 0.07, gain: 0.22, ...fading(0.12) },
  ...rippling([[84, 96, 91], [88, 98, 93], [86, 95, 100]][either(3)], secondsBetweenShards * 1.5, { s: 'vibraphone', gain: 0.22, ...fading(0.24) }),
  { s: 'fingerCymbal', speed: around(2.3), wait: secondsBetweenShards * 2, gain: 0.16, ...fading(0.18) },
]

const smashes = { burstingSnowLantern, splittingFrozenCrate, burstingPineCone, shatteringFrostFlower, crackingIceUrn, splinteringWood, breakingIce, breakingPottery, burstingMushroom, burstingLava, tearingPaper, shatteringGlass, crackingPlaster, squashingCake, snappingThorns, dentingOilDrum, smashingSmokePot, splittingCrystal, burstingBarrel, topplingLedgers, spillingBeads, scatteringChips, stavingKeg, poppingNeon, tippingCandleTable, crumblingClayPot, rattlingDryGourd, collapsingTermiteTower, splittingReedBasket, poppingSeedPod, burstingWovenBasket, smashingFruitCrate, burstingFeatherDrum, shatteringPaintedPot, crackingSunstone }
export type Smash = keyof typeof smashes
export const soundsOfSmash = (realm: RealmId): Sound[] => smashes[realms[realm].smash]()

export const createSmashSounds = (stage: SoundStage) => ({
  playSmash(realm: RealmId) {
    const sounds = soundsOfSmash(realm)
    if (stage.hasRoomForImpact(sounds.length)) stage.playImpact(combatOrbits.impacts, sounds, stage.soon())
  },
})
