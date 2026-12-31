import { mapOf } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { spawnPointOutOfView } from '../../spawning'
import type { Battle } from '../../state'
import { isInView } from '../../view'
import { centreOfPatch, patchAt, patchesWithin } from './sheet'
import { isGreen, type RegrowthState } from './state'

const nearestReach = 24
const furthestReach = 52
const crampedReach = 12
const arenaDistance = 18
const packSpread = 2
const jitter = 1
const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]]

const isAshAt = ({ patches }: RegrowthState, point: Point) => !isGreen(patches, patchAt(point))

const isAshAllRound = (state: RegrowthState, { x, z }: Point) => corners.every(([across, down]) => isAshAt(state, { x: x + across * packSpread, z: z + down * packSpread }))

const shuffled = <Item>(items: Item[]) => {
  for (let index = items.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[items[index], items[other]] = [items[other], items[index]]
  }
  return items
}

const within = ({ x, z }: Point): Point => ({ x: x + (Math.random() * 2 - 1) * jitter, z: z + (Math.random() * 2 - 1) * jitter })

const ashPatchesRound = (state: RegrowthState, player: Point) =>
  shuffled(patchesWithin(player, furthestReach).filter((patch) => state.countable[patch] && !isGreen(state.patches, patch))).map(centreOfPatch)

const sweptPoint = (battle: Battle, state: RegrowthState, player: Point) => {
  const places = ashPatchesRound(state, player)
  const passes = [
    places.filter((place) => distanceBetween(place, player) >= nearestReach && !isInView(player, place, 2)),
    places.filter((place) => distanceBetween(place, player) >= nearestReach),
    places.filter((place) => distanceBetween(place, player) >= crampedReach),
  ]
  for (const pass of passes) {
    for (let first = 0; first < pass.length; ) {
      let tried = 0
      const found = spawnPointOutOfView(battle, player, () => true, (_, attempt, attempts) => {
        tried = attempts
        return within(pass[(first + attempt) % pass.length])
      })
      if (found) return found
      first += tried || pass.length
    }
  }
  return null
}

const arenaPoint = (battle: Battle, state: RegrowthState, player: Point) => {
  const { arena } = mapOf(battle)
  const places = shuffled(state.arena.filter((patch) => !isGreen(state.patches, patch))).map(centreOfPatch).filter((place) => distanceBetween(place, arena.position) < arena.radius - 2)
  const far = places.find((place) => distanceBetween(place, player) > arenaDistance)
  const place = far ?? places.sort((a, b) => distanceBetween(b, player) - distanceBetween(a, player))[0]
  return place ? within(place) : null
}

export const ashSpawnPoint = (battle: Battle, state: RegrowthState, player: Point) => {
  if (battle.stage === 'fightingBoss') return state.isFighting ? arenaPoint(battle, state, player) : null
  if (battle.stage !== 'travelling') return null
  return spawnPointOutOfView(battle, player, (point) => isAshAllRound(state, point)) ?? sweptPoint(battle, state, player)
}
