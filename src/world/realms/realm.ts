import type { Smash } from '../../music/smashSounds'
import type { QuestKind } from '../quest'
import type { RealmId } from '../realms'
import type { BossKind, CallerRole, EnemyRole } from '../state'
import type { Recipe } from '../terrainRecipes'
import type { TrackSet } from '../../music/genres/trackSet'
import type { TwistId } from '../twists/twistList'

export type Beats = { notes: number; finestGrid: number }

export type Realm = {
  id: RealmId
  name: string
  arenaName: string
  boss: BossKind
  bossName: string
  set: TrackSet
  smash: Smash
  palette: [string, string, string]
  quest: { kind: QuestKind; story: string; objective: string; landmarkCount?: number; landmarkRadius?: number; floodsHalf?: true }
  twist?: TwistId
  terrain: Recipe
  hidesSlab?: true
  enemyNames: Partial<Record<EnemyRole, string>>
  rolesByZone: [EnemyRole[], EnemyRole[], EnemyRole[]]
  rhythm: Partial<Record<CallerRole, Beats>> & { boss: Beats }
  miniBossHealth: number
  gemWorth: number
  bossGold: number
}

export const usualEnemies: EnemyRole[] = ['swarmling', 'footman', 'charger', 'shooter', 'crusher']
export const climbers: EnemyRole[] = [...usualEnemies, 'drifter']
