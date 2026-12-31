import { Group } from 'three'
import { currentSettings } from '../../../profile/profile'
import { sealedMapOf } from '../../../world/mapOf'
import { tideOf } from '../../../world/tide/water'
import type { TideState } from '../../../world/tide/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { looks } from '../../looks'
import { createPropMaterials } from '../../world/instances'
import { createArenaFlood } from './arenaFlood'
import { createBellPieces } from './bellPieces'
import { createFloodSheet } from './floodSheet'

const stillCreep = 0.6

export const createTideLayer = (): ReactiveLayer => {
  const group = new Group()
  const materials = createPropMaterials()

  const build = (frame: Frame, tide: TideState) => {
    const map = sealedMapOf(frame.battle)
    const colours = looks[map.realm.id].theme.water
    const sheet = createFloodSheet(map, tide.floodSteps, colours)
    const arena = createArenaFlood(map, colours)
    const bells = createBellPieces(map, tide.bells, materials)
    group.add(sheet.mesh, arena.mesh, ...bells.map((bell) => bell.group))
    return { sheet, arena, bells }
  }

  let pieces: ReturnType<typeof build> | undefined

  return {
    group,
    react() {},
    update(frame: Frame) {
      const tide = tideOf(frame.battle)
      if (!tide) return
      pieces ??= build(frame, tide)
      const { reducedMotion } = currentSettings()
      const isAtBoss = frame.battle.stage === 'fightingBoss'
      materials.glow.color.setScalar(0.85 + frame.beatPulse * 0.5)
      pieces.sheet.mesh.visible = !isAtBoss && (tide.water > 0 || tide.coming > 0)
      pieces.arena.mesh.visible = isAtBoss
      for (const { uniforms } of [pieces.sheet, pieces.arena]) {
        uniforms.water.value = tide.water
        uniforms.coming.value = tide.coming
        uniforms.creep.value = reducedMotion ? stillCreep : frame.barPosition % 1
        uniforms.seconds.value = reducedMotion ? 0 : frame.elapsed
        uniforms.beat.value = frame.beatPulse
      }
      pieces.bells.forEach((bell, index) => bell.update(frame, tide.bells[index], tide.water > 0, reducedMotion))
    },
  }
}
