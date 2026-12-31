import { livingBosses, traits } from '../creatures'
import { mapBeforeAnyFall } from '../mapOf'
import type { Battle, BattleEvents } from '../state'
import { wavesOfIslands } from './climbMap'
import { groundLeft } from './fallenGround'

export const barsOfSummitWarning = 2

const wavesOwed = (battle: Battle, summitWaves: number) => {
  const bosses = livingBosses(battle)
  if (!bosses.length) return 0
  const { health, mostAtOnce } = traits[bosses[0].kind]
  const healthLeft = bosses.reduce((sum, boss) => sum + boss.health, 0) / (health * mostAtOnce)
  return Math.min(summitWaves, Math.floor((1 - healthLeft) * (summitWaves + 1)))
}

export const crumbleSummit = (battle: Battle, from: number, to: number, events: BattleEvents) => {
  const { climb } = battle
  if (!climb) return
  const map = mapBeforeAnyFall(battle)
  const summitWaves = map.climb?.summitWaves ?? 0
  if (!summitWaves) return
  if (battle.stage !== 'fightingBoss') return void (climb.summitFallsAtBar = null)
  if (climb.summitFallsAtBar === null) {
    if (climb.wavesFallen - wavesOfIslands >= wavesOwed(battle, summitWaves)) return
    climb.summitFallsAtBar = Math.ceil(to) + barsOfSummitWarning
    events.summitCracked = climb.wavesFallen + 1
    groundLeft(map, climb.wavesFallen + 1)
  } else if (Math.floor(to) > Math.floor(from) && to >= climb.summitFallsAtBar) {
    climb.summitFallsAtBar = null
    climb.wavesFallen += 1
    events.groundFell = climb.wavesFallen
  }
}
