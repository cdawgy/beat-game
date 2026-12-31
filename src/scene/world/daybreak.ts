import { Color } from 'three'
import { isMorning } from '../../world/carriedLight/daylight'
import { smoothstep } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'
import type { Battle } from '../../world/state'
import type { Look } from '../looks/look'
import { looks } from '../looks'
import type { Atmosphere } from './atmosphere'
import type { Theme } from './themes'

const dawns = new WeakMap<Battle, number>()

export const dawnShare = (battle: Battle, barPosition: number, bars: number) => {
  if (!isMorning(battle)) return 0
  const from = dawns.get(battle) ?? barPosition
  dawns.set(battle, from)
  return smoothstep(0, bars, barPosition - from)
}

const mixColour = (from: string, to: string, share: number) => `#${new Color(from).lerp(new Color(to), share).getHexString()}`

const mixNumber = (from: number, to: number, share: number) => from + (to - from) * share

export const atmosphereAt = ({ atmosphere, daybreak }: Look, battle: Battle, barPosition: number): Atmosphere => {
  const night = atmosphere[battle.stage === 'travelling' ? 'road' : 'arena']
  const share = daybreak ? dawnShare(battle, barPosition, daybreak.bars) : 0
  if (!daybreak || !share) return night
  const day = daybreak.atmosphere
  return {
    background: mixColour(night.background, day.background, share),
    fogNear: mixNumber(night.fogNear, day.fogNear, share),
    fogFar: mixNumber(night.fogFar, day.fogFar, share),
    skyColour: mixColour(night.skyColour, day.skyColour, share),
    groundColour: mixColour(night.groundColour, day.groundColour, share),
    skyBrightness: mixNumber(night.skyBrightness, day.skyBrightness, share),
    sunColour: mixColour(night.sunColour, day.sunColour, share),
    sunBrightness: mixNumber(night.sunBrightness, day.sunBrightness, share),
  }
}

export const createTileDawn = (map: RealmMap, theme: Theme, uniforms: Record<string, { value: unknown }>) => {
  const { daybreak } = looks[map.realm.id]
  if (!daybreak) return null
  const names = Object.keys(theme.tiles) as (keyof Theme['tiles'])[]
  const night = names.map((name) => new Color(theme.tiles[name]))
  const day = names.map((name) => new Color(daybreak.tiles[name]))
  let shown = 0
  return (battle: Battle, barPosition: number) => {
    const share = dawnShare(battle, barPosition, daybreak.bars)
    if (share === shown) return
    shown = share
    names.forEach((name, index) => (uniforms[`${name}Colour`].value as Color).lerpColors(night[index], day[index], share))
  }
}
