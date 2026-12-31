import type { Realm } from '../../realms/realm'
import type { Cycle } from '../phraseClock'

export type Turn = { bar: number; by: number }
export type RealmRules = { push: number; turns: Turn[]; cycle: Cycle; stoneSpacing: number; isRoad?: true; extraPacks?: true }

const calmAndBuild: Cycle['phases'] = [{ name: 'calm', bar: 1, kind: 'quiet' }, { name: 'build', bar: 13, kind: 'build' }, { name: 'gale', bar: 17, kind: 'drop' }]
const dyingDown: Cycle = { bars: 32, phases: [...calmAndBuild, { name: 'fade', bar: 29, kind: 'quiet' }] }
const toTheEnd: Cycle = { bars: 32, phases: calmAndBuild }

export const bossCycle: Cycle = { bars: 16, phases: [{ name: 'calm', bar: 1, kind: 'quiet' }, { name: 'build', bar: 7, kind: 'build' }, { name: 'gale', bar: 9, kind: 'drop' }] }

const usual: RealmRules = { push: 5, turns: [], cycle: dyingDown, stoneSpacing: 27 }

const realmRules: Record<string, Partial<RealmRules>> = {
  frozenCauseway: { push: 4, isRoad: true },
  iceWorks: { turns: [{ bar: 23, by: Math.PI / 2 }] },
  wolfPines: { stoneSpacing: 22, extraPacks: true },
  auroraFields: { cycle: toTheEnd },
  windsThrone: { turns: [{ bar: 21, by: Math.PI / 4 }, { bar: 25, by: Math.PI / 4 }] },
}

const merged = new Map<string, RealmRules>(Object.entries(realmRules).map(([id, own]) => [id, { ...usual, ...own }]))

export const rulesOfRealm = ({ id }: Realm): RealmRules => merged.get(id) ?? usual
