import type { Field } from './fields'
import { isCreepingBar, type RealmRules } from './realmRules'
import { colours, sidesOfPatch } from './sheet'
import type { RegrowthState } from './state'

const holds = (field: Field, patch: number) => field.parts.some((part) => part.patches.includes(patch))

const turnMarked = ({ patches, marked, fields }: RegrowthState) => {
  for (const patch of marked) {
    if (patches[patch] !== colours.green) continue
    patches[patch] = colours.ash
    for (const field of fields) if (field.hasTurnedGreen && holds(field, patch)) field.hasWithered = true
  }
}

const isAtTheEdge = ({ patches, countable }: RegrowthState, patch: number) =>
  sidesOfPatch(patch).some((side) => side >= 0 && countable[side] && patches[side] === colours.ash)

const chooseNext = (state: RegrowthState, chance: number) => {
  const chosen: number[] = []
  for (let patch = 0; patch < state.patches.length; patch++) {
    if (state.patches[patch] === colours.green && isAtTheEdge(state, patch) && state.random() < chance) chosen.push(patch)
  }
  return chosen
}

export const chanceOfCreep = ({ creepChance, slowPerBloom }: RealmRules, { fields }: RegrowthState) =>
  creepChance * Math.max(0, 1 - slowPerBloom * fields.filter((field) => field.isBloomed).length)

export const creepOnBarLine = (state: RegrowthState, rules: RealmRules, bar: number, cycleBars: number) => {
  turnMarked(state)
  state.marked = isCreepingBar(rules, (bar % cycleBars) + 1) ? chooseNext(state, chanceOfCreep(rules, state)) : []
  for (const field of state.fields) if (state.marked.some((patch) => holds(field, patch))) field.wasThreatened = true
}
