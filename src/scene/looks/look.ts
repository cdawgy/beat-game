import type { BufferGeometry, Group } from 'three'
import type { RealmMap } from '../../world/realmMap'
import type { EnemyRole } from '../../world/state'
import type { Creature } from '../creatures/creature'
import type { Dressing } from '../world/arenaDressing'
import type { Frame } from '../frame'
import type { Atmosphere } from '../world/atmosphere'
import type { Prop } from '../world/parts'
import type { Theme } from '../world/themes'

export type BreakableLook = { model: () => Prop; shard: () => BufferGeometry; shardColours: string[]; light: string }

export type Falling = 'steps' | 'thinning' | 'struck' | 'shards' | 'dissolving'
export type OpenSky = { depths: string; haze: string; clouds: string }

export type Rising = { group: Group; update: (frame: Frame, share: number) => void }
export type Daybreak = {
  bars: number
  atmosphere: Atmosphere
  tiles: Theme['tiles']
  backdrop: { deep: string; bright: string }
  rising: (map: RealmMap) => Rising
}

export type Look = {
  theme: Theme
  atmosphere: { road: Atmosphere; arena: Atmosphere }
  arena: { dress: Dressing; groundBeyondEdge: number }
  creatures?: Partial<Record<EnemyRole, Creature>>
  breakable: BreakableLook
  falling?: Falling
  sky?: OpenSky
  underside?: string
  daybreak?: Daybreak
}
