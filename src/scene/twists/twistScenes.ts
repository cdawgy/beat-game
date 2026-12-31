import { createStarsLayer } from './fallingStars/starsLayer'
import type { TwistId } from '../../world/twists/twistList'
import type { ReactiveLayer } from '../frame'
import { createCoilsLayer } from './coils/coilsLayer'
import { createEchoLayer } from './echo/echoLayer'
import { createTideLayer } from './tide/tideLayer'
import { createRunesLayer } from './runes/runesLayer'
import { createCarriedLightScene } from './carriedLight/carriedLightScene'
import { createContraband } from './contraband/contraband'
import { createMusicalStatues } from './musicalStatues/musicalStatues'
import { createSpotlight } from './spotlight/spotlight'
import { createRegrowth } from './regrowth/regrowth'
import { createRingDance } from './ringDance/ringDance'
import { createNorthernGale } from './northernGale/northernGale'

export const twistScenes: Record<TwistId, () => ReactiveLayer> = {
  coils: createCoilsLayer,
  echo: createEchoLayer,
  fallingStars: createStarsLayer,
  tide: createTideLayer,
  runes: createRunesLayer,
  carriedLight: createCarriedLightScene,
  musicalStatues: createMusicalStatues,
  contraband: createContraband,
  spotlight: createSpotlight,
  regrowth: createRegrowth,
  ringDance: createRingDance,
  northernGale: createNorthernGale,
}
