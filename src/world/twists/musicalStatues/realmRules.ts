import type { Realm } from '../../realms/realm'

export type RealmRules = {
  songBars: number
  lanternBar: number
  lastCallBar: number
  hallsAway: number
  crownsPerStep: number
  firstStepCrowns: number
  isEyeOnlyWarningAtFirst?: boolean
  lanternMovesBar?: number
  midSwap?: { drawBar: number; swapBar: number }
  falseStopBar?: number
  silentBarsAfterVictory?: number
}

const usual: RealmRules = { songBars: 16, lanternBar: 9, lastCallBar: 13, hallsAway: 1, crownsPerStep: 2, firstStepCrowns: 2 }

const realmRules: Record<string, Partial<RealmRules>> = {
  lanternMarket: { firstStepCrowns: 1, isEyeOnlyWarningAtFirst: true },
  silverLawn: { lanternMovesBar: 13 },
  hedgeMasque: { midSwap: { drawBar: 7, swapBar: 9 } },
  endlessTable: { songBars: 8, lanternBar: 3, lastCallBar: 6, crownsPerStep: 3, firstStepCrowns: 3 },
  queensCourt: { hallsAway: 2, falseStopBar: 8, silentBarsAfterVictory: 1 },
}

export const rulesOfRealm = ({ id }: Realm): RealmRules => ({ ...usual, ...realmRules[id] })
