import { looks } from '../../scene/looks'
import type { Atmosphere } from '../../scene/world/atmosphere'
import { everyRealm, type Realm } from '../../world/realms'

export type LightPreset = { id: string; name: string; atmosphere: Atmosphere; tempo: number }

const studio: Atmosphere = {
  background: '#1a1a22', fogNear: 0, fogFar: 0, skyColour: '#ffffff', groundColour: '#3a3450', skyBrightness: 1.8, sunColour: '#ffffff', sunBrightness: 2.2,
}

export const lightPresets = (): LightPreset[] => [
  { id: 'studio', name: 'Studio', atmosphere: studio, tempo: everyRealm[0].set.tempo.start },
  ...everyRealm.flatMap((realm) => [
    { id: `${realm.id}.road`, name: `${realm.name}: road`, atmosphere: looks[realm.id].atmosphere.road, tempo: realm.set.tempo.start },
    { id: `${realm.id}.arena`, name: `${realm.name}: arena`, atmosphere: looks[realm.id].atmosphere.arena, tempo: realm.set.tempo.boss },
  ]),
]

export const ownPresetOf = (presets: LightPreset[], realm: Realm | undefined, isBoss: boolean) =>
  realm ? presets.find((preset) => preset.id === `${realm.id}.${isBoss ? 'arena' : 'road'}`)! : presets[0]
