import { damageGrowth, livingBosses, traits } from '../../creatures'
import { mapOf } from '../../mapOf'
import { clamp, distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import type { Battle, BattleEvents, Strike } from '../../state'
import { isInside } from '../../strikes'
import { bearing, onward } from '../../strikeShapes'
import type { TwistMoment } from '../twist'
import { rulesOfBoss } from './bossRules'
import { fightHours } from './cycle'
import { dropSong } from './songs'
import type { ContrabandState, Lamp } from './state'

const places = 6
const lampRadius = 5
const insideEdge = 4
const clearOfEntrance = 3
const songsPerBar = 4

export const enterFight = (state: ContrabandState) =>
  Object.assign(state, { isFighting: true, lamps: [], songs: [], thieves: [], searchers: [], owed: 0, lastBeside: -1 })

export const lightEdgeLamp = (battle: Battle, state: ContrabandState) => {
  const { arena, arenaEntrance } = mapOf(battle)
  const others = Array.from({ length: places }, (_, place) => place).filter((place) => place !== state.lastBeside)
  state.lastBeside = others[Math.floor(Math.random() * others.length)]
  const edge = onward(arena.position, (state.lastBeside / places) * Math.PI * 2, arena.radius - insideEdge)
  const position = { x: edge.x, z: Math.min(edge.z, arenaEntrance.z - clearOfEntrance) }
  const lamp: Lamp = { ...fightHours, position, radius: lampRadius, pays: 1, isFull: false, landmark: state.lastBeside, path: [], travelled: 0 }
  state.lamps = [lamp]
}

const landingInArc = ({ centre, heading, width, hollow = 0, spread = Math.PI, haven = centre }: Strike, player: Point): Point => {
  if (haven !== centre) return onward(haven, bearing(haven, player), Math.max(distanceBetween(haven, player), hollow + 1))
  const ahead = Math.atan2(heading.x, heading.z)
  const turn = bearing(centre, player) - ahead
  const aside = clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -spread * 0.9, spread * 0.9)
  return onward(centre, ahead + aside, clamp(distanceBetween(centre, player), hollow + (width - hollow) * 0.2, hollow + (width - hollow) * 0.8))
}

const landingOf = (strike: Strike, player: Point): Point => {
  const { shape, centre, heading, length, width } = strike
  if (shape === 'arc') return landingInArc(strike, player)
  if (shape === 'circle') return onward(centre, Math.atan2(player.x - centre.x, player.z - centre.z), Math.min(distanceBetween(centre, player), width * 0.8))
  const along = clamp((player.x - centre.x) * heading.x + (player.z - centre.z) * heading.z, 3, length)
  return { x: centre.x + heading.x * along, z: centre.z + heading.z * along }
}

const keptInArena = (battle: Battle, point: Point): Point => {
  const { arena, arenaEntrance } = mapOf(battle)
  const away = distanceBetween(point, arena.position)
  const inside = away > arena.radius - 2 ? onward(arena.position, Math.atan2(point.x - arena.position.x, point.z - arena.position.z), arena.radius - 2) : point
  return { x: inside.x, z: Math.min(inside.z, arenaEntrance.z - 2) }
}

export const dropMissedNotes = ({ battle, player, to }: TwistMoment, state: ContrabandState) => {
  const boss = livingBosses(battle)[0]
  if (!boss) return
  const due = battle.strikes.filter((strike) => !strike.hasLanded && strike.hitBar <= to && strike.kind === boss.kind)
  for (const callBar of new Set(due.map((strike) => strike.callBar))) {
    const note = due.filter((strike) => strike.callBar === callBar)
    if (note.some((strike) => isInside(strike, player.position))) continue
    const bar = Math.floor(note[0].hitBar)
    if (state.droppedInBar.bar !== bar) state.droppedInBar = { bar, count: 0 }
    if (state.droppedInBar.count >= songsPerBar) continue
    state.droppedInBar.count += 1
    const strike = note.reduce((best, each) => (distanceBetween(landingOf(each, player.position), player.position) < distanceBetween(landingOf(best, player.position), player.position) ? each : best))
    const at = landingOf(strike, player.position)
    dropSong(battle, state, keptInArena(battle, at))
  }
}

export const pocketSack = (battle: Battle, state: ContrabandState, player: Point, damage: number, events: BattleEvents) => {
  const boss = livingBosses(battle)[0]
  const healShare = boss && rulesOfBoss(currentRealm(battle).boss).healSharePerPocketed
  if (!boss || !healShare) return false
  const { strikeDamage, touchDamage } = traits[boss.kind]
  if (damage !== strikeDamage * damageGrowth(battle) && damage !== touchDamage * damageGrowth(battle)) return false
  if (!state.sack) return true
  boss.health = Math.min(boss.fullHealth, boss.health + boss.fullHealth * healShare * state.sack)
  events.twist.push({ kind: 'pocketed', position: { ...player }, value: state.sack })
  state.sack = 0
  return true
}
