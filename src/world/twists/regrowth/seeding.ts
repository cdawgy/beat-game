import { isBossKind, isMiniBoss } from '../../creatures'
import type { Point } from '../../maths'
import { currentRealm } from '../../progress'
import type { Battle, BattleEvents, Enemy, EnemyRole } from '../../state'
import { distanceToField, type Field } from './fields'
import { rulesOfRealm } from './realmRules'
import { centreOfPatch, colours, patchesWithin } from './sheet'
import type { RegrowthState } from './state'

const reachOfRole: Record<EnemyRole, number> = { swarmling: 5, footman: 5, shooter: 6, charger: 6, drifter: 6, crusher: 8 }
const miniBossReach = 12
const dropGain = 1.5
const tendingReach = { round: 13, strip: 8 }

export const reachOfKill = (enemy: Enemy, isInDrop: boolean) =>
  (isBossKind(enemy.kind) || isMiniBoss(enemy) ? miniBossReach : reachOfRole[enemy.kind]) * (isInDrop ? dropGain : 1)

const partsOfKill = (reach: number) => reach / reachOfRole.swarmling

const saveMarked = (state: RegrowthState, reached: number[]) => {
  if (state.marked.some((patch) => reached.includes(patch))) state.marked = state.marked.filter((patch) => !reached.includes(patch))
}

const turnGreen = (state: RegrowthState, reached: number[]) => {
  const added: number[] = []
  for (const patch of reached) {
    if (!state.countable[patch] || state.patches[patch] === colours.bloomed) continue
    if (state.patches[patch] !== colours.green) added.push(patch)
    state.patches[patch] = colours.green
    state.heal[patch] = 0
  }
  return added
}

const nearestAsh = ({ patches, player }: RegrowthState, field: Field, from: Point) => {
  let found = -1
  let least = Infinity
  const tended = field.isStrip ? tendingReach.strip : tendingReach.round
  for (const part of field.parts) {
    for (const patch of part.patches) {
      if (patches[patch] !== colours.ash) continue
      const { x, z } = centreOfPatch(patch)
      const away = Math.hypot(x - from.x, z - from.z)
      if (away >= least || Math.hypot(x - player.x, z - player.z) > tended) continue
      found = patch
      least = away
    }
  }
  return found
}

const sendLeaf = (battle: Battle, state: RegrowthState, field: Field, from: Point, parts: number, events: BattleEvents) => {
  const patch = nearestAsh(state, field, from)
  if (patch < 0) {
    state.dryBar = battle.previousBar
    events.twist.push({ kind: 'seeded', position: { ...from }, value: 3 })
    return
  }
  state.dryBar = null
  state.heal[patch] += parts / rulesOfRealm(currentRealm(battle)).partsPerPatch
  if (state.heal[patch] >= 0.999) {
    state.heal[patch] = 0
    state.patches[patch] = colours.green
    field.hasTurnedGreen = true
  }
  events.twist.push({ kind: 'leaf', position: { ...from }, value: patch })
}

export const seedFromKill = (battle: Battle, state: RegrowthState, enemy: Enemy, events: BattleEvents) => {
  if (battle.stage === 'bossDefeated') return
  const reach = reachOfKill(enemy, state.clock.phase?.kind === 'drop')
  const reached = patchesWithin(enemy.position, reach)
  if (state.isFighting) {
    const added = turnGreen(state, reached)
    if (state.floodBar !== null && added.length) state.marked = [...state.marked, ...added]
  } else {
    saveMarked(state, reached)
    const field = state.fields.find((each) => !each.isBloomed && distanceToField(each, enemy.position) === 0)
    if (field) return sendLeaf(battle, state, field, enemy.position, partsOfKill(reach), events)
    turnGreen(state, reached.filter((patch) => !state.isField[patch]))
  }
  events.twist.push({ kind: 'seeded', position: { ...enemy.position }, value: reach })
}
