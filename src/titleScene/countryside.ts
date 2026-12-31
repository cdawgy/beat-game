import { Group } from 'three'
import type { Placement } from '../scene/world/instances'
import { bankBush, goblinTent, roundTree, wheatTuft } from '../scene/world/props/plainsProps'
import { between, createRandom, type Random } from '../scene/world/random'
import { spreadProp } from './meshes'
import { plainsHeight, shareFromRiver } from './terrainShape'

type Spread = { groves: number; perGrove: number; reach: number; size: [number, number]; widest: number; farthest: number }

const groveOf = (random: Random, { perGrove, reach, size, widest, farthest }: Spread): Placement[] => {
  const centreZ = between(random, farthest, -34)
  const centreX = between(random, -widest, widest) * (0.35 - centreZ / 260)
  return Array.from({ length: perGrove }, () => {
    const x = centreX + between(random, -reach, reach)
    const z = centreZ + between(random, -reach, reach)
    return { x, y: plainsHeight(x, z) - 0.2, z, turn: random() * Math.PI * 2, size: between(random, ...size) }
  })
}

const isInGlade = (x: number, z: number) => Math.abs(x + 5) < 34 && z < -56 && z > -136

const groves = (random: Random, spread: Spread) =>
  Array.from({ length: spread.groves }, () => groveOf(random, spread))
    .flat()
    .filter(({ x, z }) => shareFromRiver(x, z) > 1.6 && !isInGlade(x, z))

export const createCountryside = () => {
  const random = createRandom(1207)
  return new Group().add(
    spreadProp(roundTree(), groves(random, { groves: 38, perGrove: 8, reach: 9, size: [0.55, 1.15], widest: 190, farthest: -230 })),
    spreadProp(bankBush(), groves(random, { groves: 30, perGrove: 6, reach: 6, size: [0.6, 1.2], widest: 130, farthest: -160 })),
    spreadProp(wheatTuft(), groves(random, { groves: 40, perGrove: 26, reach: 7, size: [1, 1.7], widest: 80, farthest: -110 })),
    spreadProp(goblinTent(), groves(random, { groves: 4, perGrove: 3, reach: 6, size: [0.8, 1], widest: 90, farthest: -150 })),
  )
}
