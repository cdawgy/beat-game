import type { BossKind } from '../../../bosses/bossList'
import type { Wall } from './walls'

export type BossRules = {
  songBars: number
  lastCallBar: number | null
  callsHush?: { everyBars: number; untilHealthShare: number }
  damageShareInHush?: number
  healShare?: number
  spots?: { count: number; radius: number; damage: number }
  arenaWalls?: Wall[][]
}

const usual: BossRules = { songBars: 16, lastCallBar: 13 }

const barAlongX = (x: number, z: number): Wall => ({ x, z, halfX: 8, halfZ: 1.5 })
const barAlongZ = (x: number, z: number): Wall => ({ x, z, halfX: 1.5, halfZ: 8 })

const bossRules: Partial<Record<BossKind, Partial<BossRules>>> = {
  stiltFox: { damageShareInHush: 2 },
  glitterSwan: { spots: { count: 6, radius: 3, damage: 6 } },
  thousandMask: { arenaWalls: [[barAlongX(-10, 5), barAlongX(10, -5)], [barAlongZ(-10, -3), barAlongZ(10, 3)], [barAlongX(0, 10), barAlongX(0, -12)]] },
  headCook: { songBars: 8, lastCallBar: 6, healShare: 0.02 },
  madQueen: { lastCallBar: null, callsHush: { everyBars: 12, untilHealthShare: 0.25 } },
}

export const rulesOfBoss = (boss: BossKind): BossRules => ({ ...usual, ...bossRules[boss] })
