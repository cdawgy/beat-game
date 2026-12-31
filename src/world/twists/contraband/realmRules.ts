import type { Realm } from '../../realms/realm'

export type RealmRules = {
  scatterBars: number
  burnBars: number
  steps: number[]
  isPaired?: true
  isEchoed?: true
  isRolling?: true
  isGuarded?: true
}

const usual: RealmRules = { scatterBars: 4, burnBars: 8, steps: [12, 16, 20] }

const realmRules: Record<string, Partial<RealmRules>> = {
  zincYard: { scatterBars: 6, steps: [8, 12, 16] },
  fernTerraces: { isPaired: true },
  bassCaves: { isEchoed: true, burnBars: 4 },
  paintedFort: { isRolling: true },
  chequeredGate: { burnBars: 4, isGuarded: true },
}

export const rulesOfRealm = ({ id }: Realm): RealmRules => ({ ...usual, ...realmRules[id] })

export const neededSongs = ({ steps }: RealmRules, stepsDone: number) => steps[Math.min(steps.length - 1, stepsDone)]
