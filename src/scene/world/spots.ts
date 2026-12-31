import type { Frame } from '../frame'
import { createGroundGlows } from './groundGlows'

const roadSpots = 6
const spotCount = 12

export const createSpots = () => {
  const spots = createGroundGlows(Array.from({ length: spotCount }, () => ({ x: 0, z: 0, radius: 3, hex: '#000000' })))
  return {
    mesh: spots.mesh,
    update({ battle, player, palette, elapsed, beatPulse, intensity }: Frame) {
      const shown = battle.stage === 'fightingBoss' ? spotCount : roadSpots
      spots.mesh.count = shown
      for (let index = 0; index < shown; index++) {
        const pace = 0.35 + (index % 4) * 0.12
        const x = player.position.x + Math.sin(elapsed * pace + index * 2.4) * (9 + (index % 3) * 5)
        const z = player.position.z + Math.cos(elapsed * pace * 1.3 + index * 1.9) * (7 + (index % 4) * 3)
        spots.move(index, x, z, 3 + beatPulse * 0.6, 0.34)
        spots.tint(index, palette[index % 3])
      }
      spots.uniforms.brightness.value = 0.1 + intensity * 0.04 + beatPulse * 0.1
    },
  }
}
