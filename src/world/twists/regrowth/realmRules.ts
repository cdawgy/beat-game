import type { Realm } from '../../realms/realm'

export type RealmRules = {
  creepBars: [number, number][]
  creepChance: number
  slowPerBloom: number
  partsPerPatch: number
  isStrip?: true
}

const usual: RealmRules = { creepBars: [[9, 16]], creepChance: 1 / 4, slowPerBloom: 0, partsPerPatch: 10 }

export const realmRules: Record<string, Partial<RealmRules>> = {
  ashFlats: { creepBars: [[13, 16]], partsPerPatch: 6 },
  baobabRoad: { isStrip: true, partsPerPatch: 12 },
  termiteCity: { creepBars: [[9, 20]], partsPerPatch: 28 },
  reedRiver: { partsPerPatch: 30 },
  hollowTree: { creepBars: [[1, 16], [25, 32]], creepChance: 1 / 9, slowPerBloom: 1 / 3, partsPerPatch: 32 },
}

export const rulesOfRealm = ({ id }: Realm): RealmRules => ({ ...usual, ...realmRules[id] })

export const isCreepingBar = ({ creepBars }: RealmRules, bar: number) => creepBars.some(([first, last]) => bar >= first && bar <= last)
