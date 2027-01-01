import type { Realm } from '../../realms/realm'
import type { ObjectiveKind } from './objectives/objective'

export type RealmRules = {
  objective: ObjectiveKind
  songBars: number
  lastCallBar: number
  isEyeOnlyWarningAtFirst?: boolean
  falseStopBar?: number
  silentBarsAfterVictory?: number
}

const usual: RealmRules = { objective: 'crowns', songBars: 8, lastCallBar: 6 }

const realmRules: Record<string, Partial<RealmRules>> = {
  lanternMarket: { objective: 'crowns', isEyeOnlyWarningAtFirst: true },
  silverLawn: { objective: 'danceFloor' },
  hedgeMasque: { objective: 'impostor' },
  endlessTable: { objective: 'waiters' },
  queensCourt: { objective: 'lastSong', falseStopBar: 4, silentBarsAfterVictory: 1 },
}

export const rulesOfRealm = ({ id }: Realm): RealmRules => ({ ...usual, ...realmRules[id] })
