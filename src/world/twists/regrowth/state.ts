import type { Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import { createRandom, type Random } from '../../seededRandom'
import type { Battle } from '../../state'
import { createClock, type PhraseClock } from '../phraseClock'
import { planFields, type Field } from './fields'
import { rulesOfRealm } from './realmRules'
import { colours, countablePatches, patchCount, patchesWithin } from './sheet'
import { thinGroundBy, type ThinGround } from './thinGround'

const wildReach = 14

export type RegrowthState = {
  kind: 'regrowth'
  clock: PhraseClock
  patches: Uint8Array
  countable: Uint8Array
  heal: Float32Array
  isField: Uint8Array
  dryBar: number | null
  marked: number[]
  fields: Field[]
  greenShare: number
  arena: number[]
  player: Point
  isFighting: boolean
  floodBar: number | null
  hasFlooded: boolean
  random: Random
  thinGround: ThinGround | null
}

export const createState = (battle: Battle, map: RealmMap): RegrowthState => {
  const countable = countablePatches(map)
  const patches = new Uint8Array(patchCount)
  patchesWithin(map.start, wildReach).forEach((patch) => (patches[patch] = colours.wild))
  const fields = planFields(map.landmarks, Boolean(rulesOfRealm(map.realm).isStrip), countable)
  const isField = new Uint8Array(patchCount)
  for (const field of fields) for (const part of field.parts) for (const patch of part.patches) isField[patch] = 1
  return {
    kind: 'regrowth', clock: createClock(), patches, countable, heal: new Float32Array(patchCount), isField, dryBar: null, marked: [], fields,
    greenShare: 0, arena: [], player: { ...map.start }, isFighting: false, floodBar: null, hasFlooded: false,
    random: createRandom(`${battle.seed}:${battle.realmIndex}:creep`),
    thinGround: battle.captive ? thinGroundBy(battle.captive.cell, countable, isField) : null,
  }
}

export const regrowthOf = (battle: Battle) => battle.twist as RegrowthState

export const isGreen = (patches: Uint8Array, patch: number) => patches[patch] === colours.green || patches[patch] === colours.bloomed
