import { Group } from 'three'
import type { HiddenCell } from '../../world/hiddenCell'
import { distanceBetween } from '../../world/maths'
import type { Quest } from '../../world/quest'
import type { RealmMap } from '../../world/realmMap'
import type { Realm } from '../../world/realms'
import type { Frame } from '../frame'
import { looks } from '../looks'
import { createArena } from './arena'
import { createBackdrop } from './backdrop'
import { createBarriers } from './barriers'
import { createBeams } from './beams'
import { dawnShare } from './daybreak'
import { createFallingGround, fallWithTheGround } from './fallingGround'
import { createOpenSky } from './openSky'
import { createCorridor } from './corridor'
import { createGround } from './ground'
import { createSinkingRock, liftRock } from './hiddenRock'
import { createPropMaterials } from './instances'
import { createMist } from './mist'
import { createMotes } from './motes'
import { createPortal } from './portal'
import { createScenery } from './scenery'
import { createShrines } from './shrines'
import { createSpots } from './spots'
import { layTiles } from './tiles'
import { createWater } from './water'

export const createRealm = (map: RealmMap, next: Realm | undefined, quest: Quest, cell?: HiddenCell) => {
  const look = looks[map.realm.id]
  const { theme } = look
  const materials = createPropMaterials()
  const fallingGround = map.climb && createFallingGround(map, look.falling ?? 'steps')
  if (map.climb) Object.values(materials).forEach(fallWithTheGround)
  const tiles = layTiles(map)
  const cover = cell && liftRock(tiles, cell)
  const ground = createGround(map, cover?.kept ?? tiles, theme)
  const scenery = createScenery(map, quest, tiles, theme, materials, cover && ((point) => cover.isCovering(point) || distanceBetween(point, cell!.centre) < (theme.sinksAroundCell ?? 0)), cell?.wall)
  const sinkingRock = cover && createSinkingRock([ground.lay(cover.covering), scenery.onCover], ground.lay(cover.floor))
  const water = map.climb ? createOpenSky(map, look) : createWater(tiles, theme.water)
  const backdrop = map.climb ? null : createBackdrop(map, theme.backdrop, look.daybreak)
  const arena = createArena(map, materials)
  const corridor = createCorridor(map, theme, materials)
  const barriers = createBarriers(map)
  const portal = createPortal(map, next, theme, materials)
  const shrines = createShrines(map, theme, materials)
  const beams = createBeams(map)
  const spots = createSpots()
  const motes = createMotes(theme.motes)
  const rising = look.daybreak?.rising(map)
  const group = new Group().add(
    ground.group, water.group, scenery.group, arena.group,
    corridor.group, barriers.group, portal.group, shrines.group, beams.mesh, spots.mesh, motes.points,
  )
  if (backdrop) group.add(backdrop.mesh)
  if (sinkingRock) group.add(sinkingRock.group)
  if (rising) group.add(rising.group)
  if (theme.surface === 'moss' && !map.climb) group.add(createMist(tiles))
  return {
    group,
    update(frame: Frame) {
      materials.glow.color.setScalar(0.85 + frame.beatPulse * (0.4 + frame.intensity * 0.3))
      fallingGround?.update(frame)
      ground.update(frame)
      sinkingRock?.update(frame.battle.captive, frame.elapsed, frame.seconds)
      water.update(frame)
      backdrop?.update(frame)
      arena.update(frame.beatPulse)
      corridor.update(frame)
      barriers.update(frame)
      portal.update(frame)
      shrines.update(frame.beatPulse)
      beams.update(frame)
      spots.update(frame)
      motes.update(frame)
      if (look.daybreak) rising?.update(frame, dawnShare(frame.battle, frame.barPosition, look.daybreak.bars))
    },
  }
}
