import { livingBosses } from '../../creatures'
import { mapOf } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import { stepsPerBar } from '../../rhythm'
import type { Battle, Strike } from '../../state'
import type { TwistMoment } from '../twist'
import { callPhase, type ClockBeat } from '../phraseClock'
import { rulesOfBoss, type BossRules } from './bossRules'
import { noWalls, type MusicalStatuesState, type Spot } from './state'
import { evictFrom, isInWall, type Wall } from './walls'

const hushBeatOfSpots = 0.25
const spotSpacing = 7.5
const spotSlide = 7
const beamStep = 0.5
const beatsPerBar = 4

const rulesNow = (battle: Battle) => rulesOfBoss(currentRealm(battle).boss)

export const enterFight = ({ battle }: TwistMoment, state: MusicalStatuesState) => {
  const { arena } = mapOf(battle)
  const { arenaWalls = [], callsHush } = rulesNow(battle)
  Object.assign(state, {
    isFighting: true, walls: noWalls, coming: null, lanternHall: null, isHushed: false, arenaPlan: -1, spots: [],
    nextCalledHush: callsHush?.everyBars ?? 0,
    arenaPlans: arenaWalls.map((walls) => walls.map((wall) => ({ ...wall, x: arena.position.x + wall.x, z: arena.position.z + wall.z }))),
  })
}

const scatterSpots = (battle: Battle, player: Point, { count, radius }: NonNullable<BossRules['spots']>): Spot[] => {
  const { arena } = mapOf(battle)
  const spots: Spot[] = []
  const reach = arena.radius - radius
  for (let attempt = 0; spots.length < count && attempt < 200; attempt++) {
    const angle = Math.random() * Math.PI * 2
    const away = spots.length ? Math.sqrt(Math.random()) * reach : Math.random() * radius
    const centre = spots.length ? arena.position : player
    const to = { x: centre.x + Math.sin(angle) * away, z: centre.z + Math.cos(angle) * away }
    if (spots.some((spot) => distanceBetween(spot.to, to) < spotSpacing)) continue
    const slide = Math.random() * Math.PI * 2
    spots.push({ to, from: { x: to.x + Math.sin(slide) * spotSlide, z: to.z + Math.cos(slide) * spotSlide }, radius })
  }
  return spots
}

const spotStrike = ({ to, radius }: Spot, damage: number, callBar: number, hitBar: number): Strike => ({
  kind: null, shape: 'circle', effect: 'slam', source: null, centre: { ...to }, heading: { x: 0, z: 1 }, length: 0, width: radius, damage, callBar, hitBar, hasLanded: false,
})

export const fightBarLine = ({ battle, player, events }: TwistMoment, state: MusicalStatuesState, { at, bar }: ClockBeat) => {
  const { lastCallBar, songBars, spots, callsHush } = rulesNow(battle)
  if (bar === lastCallBar) {
    if (state.arenaPlans.length) state.coming = state.arenaPlans[(state.arenaPlan + 1) % state.arenaPlans.length]
    if (spots) {
      state.spots = scatterSpots(battle, player.position, spots)
      const hitBar = at + songBars - lastCallBar + hushBeatOfSpots
      battle.strikes.push(...state.spots.map((spot) => spotStrike(spot, spots.damage, at, hitBar)))
      events.cues.push({ voice: 'bossAnswer', bar: hitBar, step: hushBeatOfSpots * stepsPerBar })
    }
  }
  const boss = livingBosses(battle)[0]
  if (!callsHush || !boss || boss.health <= boss.fullHealth * callsHush.untilHealthShare) return
  if (state.clock.time + 2 < state.nextCalledHush - 0.5) return
  callPhase(state.clock, 'hush', 'hush', 2)
  state.nextCalledHush += callsHush.everyBars
}

export const soundSpotCall = ({ battle, events }: TwistMoment, { at, bar }: ClockBeat) => {
  const { lastCallBar, spots } = rulesNow(battle)
  if (spots && lastCallBar !== null && bar === lastCallBar - 1) events.cues.push({ voice: 'bossCall', bar: at + 1 / beatsPerBar, step: 0 })
}

export const startFightHush = ({ battle }: TwistMoment, state: MusicalStatuesState) => {
  state.bossHealthAtHush = livingBosses(battle)[0]?.health ?? 0
}

export const endFightHush = ({ battle, player }: TwistMoment, state: MusicalStatuesState) => {
  const { healShare } = rulesNow(battle)
  const boss = livingBosses(battle)[0]
  if (healShare && boss && boss.health >= state.bossHealthAtHush) boss.health = Math.min(boss.fullHealth, boss.health + boss.fullHealth * healShare)
  state.spots = []
  if (!state.coming) return
  state.arenaPlan = (state.arenaPlan + 1) % state.arenaPlans.length
  state.walls = state.coming
  state.coming = null
  evictFrom(battle, player.position)
}

const lengthUntilWall = ({ centre, heading, length }: Strike, walls: Wall[]) => {
  const ahead = walls.filter((wall) => !isInWall(wall, centre))
  for (let along = 0; along < length; along += beamStep) {
    const point = { x: centre.x + heading.x * along, z: centre.z + heading.z * along }
    if (ahead.some((wall) => isInWall(wall, point))) return along
  }
  return length
}

export const stopBeams = (battle: Battle, walls: Wall[]) => {
  if (!walls.length) return
  battle.strikes.forEach((strike) => {
    if (strike.effect === 'beam' && strike.kind && !strike.hasLanded) strike.length = lengthUntilWall(strike, walls)
  })
}
