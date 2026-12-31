import type { WeaponId } from '../arsenal'
import type { HeroId } from '../heroes'

export type Hero = {
  id: HeroId
  name: string
  epithet: string
  description: string
  bonus: { name: string; effect: string }
  health: number
  pace: number
  startsWith: WeaponId
  hoverSeconds: number | null
  thirst?: { kills: number; heals: number; potionShare: number }
  goldShare?: number
  criticalChance?: number
  seaLegs?: { healPerSecond: number }
  powerShare?: number
  firstLight?: number
  standFast?: { bars: number; damageShare: number }
  secondSelf?: { every: number }
  coldComfort?: { reach: number; bars: number; restBars: number }
  neverStill?: { damagePerBar: number; mostBars: number }
  cards?: number
  closeShave?: { reach: number; bars: number; damageGain: number }
  ripening?: { bars: number; gain: number }
  openingNote?: number
}
