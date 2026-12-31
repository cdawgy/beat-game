import { isBoss, isMiniBoss } from '../../creatures'
import { costToGoal } from '../../flowField'
import { kindAt, mapOf, roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import { pursuitField } from '../../pursuit'
import type { RealmMap } from '../../realmMap'
import type { Battle, BattleEvents, Enemy, EnemyRole } from '../../state'
import { onward } from '../../strikeShapes'
import { keepOnLand } from '../../walking'
import { rulesOfRealm } from './realmRules'
import { sackSize } from './sack'
import type { ContrabandState } from './state'

export const pickupReach = 4
const lyingBars = 12
const unreadyBars = 1
const flungLeast = 5
const flungMost = 7
const longestWalk = 16
const turnsTried = 12
const mostLying = 60
const scattered = 3

const worth: Record<EnemyRole, number> = { swarmling: 0.15, footman: 0.3, drifter: 0, shooter: 1, charger: 1, crusher: 3 }
const miniBossWorth = 6

const isDry = (map: RealmMap, point: Point) => !['mountain', 'deepWater'].includes(kindAt(map, point))

const dryNear = (map: RealmMap, at: Point): Point => {
  const position = { ...at }
  keepOnLand(map, position, 0.8)
  if (isDry(map, position)) return position
  for (let away = 2; away <= 24; away += 2) {
    for (let turn = 0; turn < 8; turn++) {
      const point = onward(at, (turn / 8) * Math.PI * 2, away)
      if (isDry(map, point) && roomAt(map, point) >= 0.8) return point
    }
  }
  return position
}

export const dropSong = (battle: Battle, state: ContrabandState, at: Point, { from = at, readyIn = 0, lasts = lyingBars } = {}) => {
  const position = dryNear(mapOf(battle), at)
  const now = battle.previousBar
  state.songs.push({ position, from: { ...from }, bornBar: now, readyBar: now + readyIn, fadesBar: now + lasts })
  if (state.songs.length > mostLying) state.songs.shift()
}

const canFetch = (battle: Battle, player: Point, point: Point) => {
  const map = mapOf(battle)
  if (!isDry(map, point) || roomAt(map, point) < 0.8) return false
  if (battle.stage === 'fightingBoss') return distanceBetween(point, map.arena.position) <= map.arena.radius - 2 && point.z <= map.arenaEntrance.z - 2
  if (!battle.quest.isComplete && point.z < map.corridorEntrance.z + 2) return false
  return costToGoal(pursuitField(battle, player), point) <= longestWalk
}

const landingNear = (battle: Battle, player: Point, angle: number) => {
  const distance = flungLeast + Math.random() * (flungMost - flungLeast)
  for (let turn = 0; turn < turnsTried; turn++) {
    const swerve = (turn % 2 ? 1 : -1) * Math.ceil(turn / 2) * ((Math.PI * 2) / turnsTried)
    const point = onward(player, angle + swerve, distance)
    if (canFetch(battle, player, point)) return point
  }
  return player
}

export const payForSlain = (battle: Battle, state: ContrabandState, enemy: Enemy) => {
  if (isBoss(enemy)) return
  state.owed += isMiniBoss(enemy) ? miniBossWorth : worth[enemy.kind as EnemyRole]
  for (let song = 0; state.owed > 0.999; song++) {
    state.owed -= 1
    dropSong(battle, state, song ? onward(enemy.position, song * 2.4, 1.6) : enemy.position)
  }
}

export const scatterSack = (battle: Battle, state: ContrabandState, player: Point, events: BattleEvents) => {
  const lost = Math.min(scattered, state.sack)
  if (!lost) return
  state.sack -= lost
  const turn = Math.random() * Math.PI * 2
  const { scatterBars } = rulesOfRealm(currentRealm(battle))
  for (let song = 0; song < lost; song++) {
    dropSong(battle, state, landingNear(battle, player, turn + (song / lost) * Math.PI * 2), { from: player, readyIn: unreadyBars, lasts: scatterBars })
  }
  events.twist.push({ kind: 'scattered', position: { ...player }, value: lost })
}

export const gatherSongs = (state: ContrabandState, player: Point, bar: number, events: BattleEvents) => {
  state.songs = state.songs.filter((song) => {
    if (bar >= song.fadesBar) return false
    if (state.sack >= sackSize || bar < song.readyBar || distanceBetween(song.position, player) > pickupReach) return true
    state.sack += 1
    events.twist.push({ kind: 'gathered', position: { ...song.position } })
    return false
  })
}
