import type { BossKind } from '../../../bosses/bossList'
import type { Realm } from '../../realms/realm'

export type RealmRules = {
  needs: number[]
  radii: number[]
  statues: number
  troupe: number
  cutsOne?: true
  strength: number
  wildBars?: number
  stareEveryBars?: number
}

const usual: RealmRules = { needs: [7, 10, 13], radii: [1.2, 2.2, 3.2], statues: 8, troupe: 2, strength: 1 }

const realmRules: Record<string, Partial<RealmRules>> = {
  highPastures: { needs: [5, 10, 13], radii: [0.6, 2.2, 3.2], statues: 12, troupe: 3, cutsOne: true },
  featherAvenue: { troupe: 4 },
  stackedHouses: { strength: 2, wildBars: 24 },
  sunstonePlaza: { stareEveryBars: 8 },
}

const merged = new Map<string, RealmRules>(Object.entries(realmRules).map(([id, own]) => [id, { ...usual, ...own }]))

export const rulesOfRealm = ({ id }: Realm): RealmRules => merged.get(id) ?? usual

export const silencesTheLine: Partial<Record<BossKind, true>> = { silentKing: true }
