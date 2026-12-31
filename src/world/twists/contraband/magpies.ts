import { enemies } from '../../../enemies/enemyList'
import { isMiniBoss, traits } from '../../creatures'
import { distanceBetween, headingBetween } from '../../maths'
import type { Enemy } from '../../state'
import type { TwistMoment } from '../twist'
import { dropSong } from './songs'
import type { ContrabandState } from './state'

const bite = 3
const bodyRadius = 0.55
const flightSpeed = 9
const flightBars = 4
const goneBeyond = 50
const mostBirds = 3
const restAfterEmptyBite = 1

export const isMagpie = (enemy: Enemy) => enemy.kind === 'drifter' && !isMiniBoss(enemy)

export const flightOf = (state: ContrabandState, enemy: Enemy) => state.thieves.find((thief) => thief.enemy === enemy)

const reaches = (bird: Enemy, distance: number) => distance <= traits.drifter.radius + bodyRadius + (bird.dash ? bird.dash.width / 4 : 0)

const thinTheFlock = ({ battle }: TwistMoment) => {
  const surplus = new Set(battle.enemies.filter(isMagpie).slice(mostBirds))
  if (!surplus.size) return
  battle.enemies = battle.enemies.filter((enemy) => !surplus.has(enemy))
  battle.spawnsOwed += (surplus.size * (enemies.drifter.packSize + 1)) / enemies.drifter.packSize
}

const stealSongs = ({ battle, player, to, events }: TwistMoment, state: ContrabandState) => {
  for (const bird of battle.enemies) {
    if (!isMagpie(bird) || bird.health <= 0 || flightOf(state, bird) || (state.bitesReadyAt.get(bird) ?? 0) > to) continue
    if (!reaches(bird, distanceBetween(bird.position, player.position))) continue
    state.toll = bite
    if (!state.sack) {
      state.bitesReadyAt.set(bird, to + restAfterEmptyBite)
      continue
    }
    state.sack -= 1
    bird.dash = null
    bird.home = { ...bird.position }
    state.thieves.push({ enemy: bird, untilBar: to + flightBars, flight: headingBetween(player.position, bird.position) })
    events.twist.push({ kind: 'stolen', position: { ...bird.position }, value: 1 })
  }
}

const flyThievesOff = ({ battle, player, to }: TwistMoment, state: ContrabandState) => {
  const gone = new Set<Enemy>()
  state.thieves = state.thieves.filter(({ enemy, untilBar }) => {
    if (!battle.enemies.includes(enemy)) return false
    if (to >= untilBar || distanceBetween(enemy.position, player.position) > goneBeyond) {
      gone.add(enemy)
      return false
    }
    enemy.rootedUntilBar = untilBar
    enemy.facing = Math.atan2(enemy.position.x - player.position.x, enemy.position.z - player.position.z)
    return true
  })
  if (gone.size) battle.enemies = battle.enemies.filter((enemy) => !gone.has(enemy))
}

export const tendMagpies = (moment: TwistMoment, state: ContrabandState) => {
  thinTheFlock(moment)
  stealSongs(moment, state)
  flyThievesOff(moment, state)
}

export const flightPush = (state: ContrabandState, enemy: Enemy) => {
  const thief = flightOf(state, enemy)
  return thief ? { x: thief.flight.x * flightSpeed, z: thief.flight.z * flightSpeed } : { x: 0, z: 0 }
}

export const takeBack = (moment: Pick<TwistMoment, 'battle'>, state: ContrabandState, enemy: Enemy) => {
  if (flightOf(state, enemy)) dropSong(moment.battle, state, enemy.position)
  state.thieves = state.thieves.filter((thief) => thief.enemy !== enemy)
}
