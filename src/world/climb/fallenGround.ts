import type { Point } from '../maths'
import { kindCodes, type RealmMap } from '../realmMap'
import { cellUnder } from '../routes'
import { visitDisc } from '../terrainPainting'
import { remeasureRooms } from '../terrainShaping'
import type { Climb } from './climbClock'
import { wavesPerIsland, type ClimbPlan } from './climbMap'

const wavesOfWarning = 2
const spreadOfPack = 4
const wavesRemembered = wavesPerIsland + 1

const remembered = new WeakMap<RealmMap, Map<number, RealmMap>>()

const rememberedOf = (map: RealmMap) => {
  const known = remembered.get(map) ?? new Map<number, RealmMap>()
  remembered.set(map, known)
  return known
}

const firstPlaceStanding = ({ islands, summit }: ClimbPlan, wavesFallen: number) => (islands[Math.ceil(wavesFallen / wavesPerIsland)] ?? summit).centre

const takeAway = (ground: RealmMap, plan: ClimbPlan, wavesGone: number, wavesFallen: number): RealmMap => {
  const kinds = Uint8Array.from(ground.kinds)
  const falling: number[] = []
  plan.fallsInWave.forEach((wave, cell) => {
    if (wave <= wavesGone || wave > wavesFallen) return
    kinds[cell] = kindCodes.deepWater
    falling.push(cell)
  })
  const start = firstPlaceStanding(plan, wavesFallen)
  if (!falling.length) return { ...ground, start }
  return {
    ...ground, kinds, start, rooms: remeasureRooms(ground.rooms, kinds, falling),
    obstacles: ground.obstacles.filter(({ position }) => kinds[cellUnder(position)] !== kindCodes.deepWater),
  }
}

export const groundLeft = (map: RealmMap, wavesFallen: number): RealmMap => {
  if (!map.climb || !wavesFallen) return map
  const known = rememberedOf(map)
  const ready = known.get(wavesFallen)
  if (ready) return ready
  const before = known.get(wavesFallen - 1)
  const ground = before ? takeAway(before, map.climb, wavesFallen - 1, wavesFallen) : takeAway(map, map.climb, 0, wavesFallen)
  known.set(wavesFallen, ground)
  known.forEach((_, wave) => wave < wavesFallen - wavesRemembered && known.delete(wave))
  return ground
}

export const prepareComingWave = (map: RealmMap, { island }: Climb) => {
  const known = rememberedOf(map)
  for (let wave = island * wavesPerIsland + 1; wave <= (island + 1) * wavesPerIsland; wave++) if (!known.has(wave)) return void groundLeft(map, wave)
}

export const isAboutToFall = ({ climb: plan }: RealmMap, climb: Climb | null, point: Point) => {
  if (!plan || !climb) return false
  let isDoomed = false
  visitDisc(point, spreadOfPack, (cell) => {
    const wavesAway = plan.fallsInWave[cell] - climb.wavesFallen
    isDoomed ||= wavesAway > 0 && wavesAway <= wavesOfWarning
  })
  return isDoomed
}
