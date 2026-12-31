import { isBossKind, isLarge } from '../world/creatures'
import type { BattleEvents } from '../world/state'
import { combatOrbits } from './layers'
import type { Mixer } from './mixer'
import type { Sound, SoundStage } from './soundStage'

const secondsStillOnBeat = 0.03
const secondsToForgetThumps = 0.9
const comfortableThumps = 2.5
const quietestThump = 0.3
const heaviestDamage = 32

const between = (low: number, high: number) => low + Math.random() * (high - low)
const either = (count: number) => Math.floor(Math.random() * count)
const crunches: (() => Sound)[] = [
  () => ({ s: 'drumRim', n: either(3), speed: between(0.75, 1.1), lpf: 4200, gain: 0.6, lasts: 0.2 }),
  () => ({ s: 'whipCrack', n: either(2), speed: between(0.6, 0.9), lpf: 3600, gain: 0.55, lasts: 0.2 }),
  () => ({ s: 'shakerSlap', n: either(2), speed: between(0.5, 0.75), lpf: 5000, gain: 0.7, lasts: 0.2 }),
]

const enemyHitSounds = (weight: number, isCritical: boolean): Sound[] => [
  { s: 'warDrumMuted', n: either(3), speed: between(1.25, 1.7) - weight * 0.35, gain: 0.7 + 0.3 * weight, lasts: 0.25 },
  crunches[either(crunches.length)](),
  { s: 'pink', decay: between(0.03, 0.06), sustain: 0, bpf: between(900, 1700), bpq: 0.9, gain: 0.5, lasts: 0.07 },
  ...(isCritical
    ? [
        { s: 'giantDrum', n: 2, speed: between(0.85, 1), gain: 0.9 },
        { s: 'brakeDrum', n: either(2), speed: between(1.1, 1.35), release: 0.15, lasts: 0.1, gain: 0.42 },
      ]
    : []),
]

const enemyDeathSounds = (isLarge: boolean): Sound[] => [
  { s: 'giantDrum', n: either(3), speed: isLarge ? between(0.7, 0.85) : between(1.2, 1.6), gain: isLarge ? 1 : 0.6, lasts: 0.3 },
  { s: 'shakerSlap', n: either(2), speed: between(0.4, 0.6), gain: 0.55, lasts: 0.25 },
  { s: 'brown', attack: 0.005, decay: isLarge ? 0.3 : 0.12, sustain: 0, lpf: 1500, lpenv: 2, lpdecay: 0.1, gain: 0.8, lasts: 0.3 },
]

const bossDeathSounds: Sound[] = [
  { s: 'warDrum', n: 0, speed: 0.7, gain: 1.3, room: 0.4 },
  { s: 'gong', gain: 1.1, room: 0.4 },
  { s: 'crash', n: 0, gain: 0.8 },
  { s: 'brown', decay: 1.4, sustain: 0, lpf: 420, gain: 1.6, lasts: 1.5 },
  { s: 'windChimes', wait: 0.4, gain: 0.4 },
]

const bodyBlowSounds = (strength: number): Sound[] => [
  { s: 'warDrum', n: 0, speed: 0.78, gain: 1.1 + 0.3 * strength },
  { s: 'warDrumMuted', n: 0, speed: 0.95, gain: 1.2 },
  { s: 'sine', note: 33, penv: 14, pdecay: 0.09, decay: 0.35 + 0.35 * strength, sustain: 0, gain: 0.8 + 0.35 * strength, lasts: 0.75 },
  { s: 'whipCrack', n: 0, speed: 0.55, lpf: 2400, gain: 0.9 * strength + 0.3, lasts: 0.35 },
  { s: 'cellosShort', note: 40, gain: 0.55 * strength + 0.25, lpf: 1100 },
  { s: 'cellosShort', note: 39, gain: 0.55 * strength + 0.25, lpf: 1100 },
  { s: 'brown', decay: 0.18 + 0.2 * strength, sustain: 0, lpf: 1300, gain: 1.1, lasts: 0.4 },
]

type GatheredHits = { enemies: number; isCritical: boolean }

export const createImpacts = (stage: SoundStage, mixer: Mixer) => {
  let gathered: GatheredHits | undefined
  let gatheredDeaths = 0
  let isLargeDeath = false
  let gatheredStep = -1
  let recentThumps = 0
  let lastThumpAt = 0

  const thump = () => {
    const sinceLast = stage.soon() - lastThumpAt
    recentThumps = recentThumps * Math.exp(-sinceLast / secondsToForgetThumps) + 1
    lastThumpAt = stage.soon()
    return Math.max(quietestThump, 1 / (1 + Math.max(0, recentThumps - comfortableThumps) * 0.35))
  }

  const release = () => {
    const isOnBeat = stage.secondsIntoStep() < secondsStillOnBeat
    if (!gathered && !gatheredDeaths) return
    if (stage.currentStep() === gatheredStep && !isOnBeat) return
    const loudness = thump()
    const sounds = [
      ...(gathered ? enemyHitSounds(Math.min(1, Math.log2(1 + gathered.enemies) / 4 + (gathered.isCritical ? 0.35 : 0)), gathered.isCritical) : []),
      ...(gatheredDeaths ? enemyDeathSounds(isLargeDeath) : []),
    ]
    gathered = undefined
    gatheredDeaths = 0
    isLargeDeath = false
    if (stage.hasRoomForImpact(sounds.length)) stage.playImpact(combatOrbits.impacts, sounds.map((sound) => ({ ...sound, gain: Number(sound.gain) * loudness })), stage.soon())
  }

  return {
    releaseImpacts: release,
    playEnemyHit(hits: BattleEvents['hits']) {
      if (!hits.length) return
      gathered = { enemies: (gathered?.enemies ?? 0) + hits.length, isCritical: Boolean(gathered?.isCritical) || hits.some((hit) => hit.isCritical) }
      gatheredStep = stage.currentStep()
    },
    playEnemyDeath(deaths: BattleEvents['deaths']) {
      if (deaths.some(({ kind }) => isBossKind(kind))) stage.play(combatOrbits.effects, bossDeathSounds, stage.soon())
      if (!deaths.length) return
      gatheredDeaths += deaths.length
      isLargeDeath ||= deaths.some(isLarge)
      gatheredStep = stage.currentStep()
    },
    playPlayerHurt(damage: number) {
      const strength = Math.min(1, Math.max(0.4, damage / heaviestDamage))
      mixer.flinchFrom(strength)
      stage.play(combatOrbits.effects, bodyBlowSounds(strength), stage.soon())
    },
  }
}
