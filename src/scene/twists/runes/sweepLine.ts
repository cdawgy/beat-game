import { AdditiveBlending, Color, MeshBasicMaterial, PlaneGeometry } from 'three'
import { cycleFor, firesInBar } from '../../../world/runes/line'
import { lineSpan, type RunesState } from '../../../world/runes/state'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { drape } from '../../terrain/drape'

const reach = 72
const linesEachSide = 1
const height = 0.42
const colour = new Color('#a8ecff')

export const createSweepLine = () => {
  const geometry = new PlaneGeometry(1, 1, 1, 48).rotateX(-Math.PI / 2)
  const material = drape(new MeshBasicMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending }))
  const lines = createInstances(geometry, material, (linesEachSide * 2 + 1) * 3, true)
  lines.mesh.renderOrder = 11
  const tint = new Color()

  return {
    group: lines.mesh,
    update(state: RunesState | null, { barPosition, beatPulse, player }: Frame) {
      lines.begin()
      if (state && state.clock.start !== null) {
        const time = barPosition - state.clock.start
        const isFiring = firesInBar(cycleFor(state.isInArena), time)
        const along = (((time % 1) + 1) % 1) * lineSpan
        const first = Math.floor(player.position.x / lineSpan) - linesEachSide
        const bright = isFiring ? 0.85 + beatPulse * 0.15 : 0.3
        const width = isFiring ? 0.8 : 0.35
        for (let strip = first; strip <= first + linesEachSide * 2; strip++) {
          const x = strip * lineSpan + along
          const z = player.position.z
          lines.add({ x, z, y: height, scaleX: width, scaleY: 1, scaleZ: reach, colour: tint.copy(colour).multiplyScalar(bright) })
          lines.add({ x: x - width * 1.6, z, y: height, scaleX: width * 2.4, scaleY: 1, scaleZ: reach, colour: tint.copy(colour).multiplyScalar(bright * 0.22) })
          lines.add({ x: x - width * 4, z, y: height, scaleX: width * 2.4, scaleY: 1, scaleZ: reach, colour: tint.copy(colour).multiplyScalar(bright * 0.08) })
        }
      }
      lines.commit()
    },
  }
}
