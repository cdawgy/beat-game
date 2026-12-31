import { OctahedronGeometry, type Color } from 'three'
import { gemTiers, gemTierOf } from '../../gemColours'
import { gemValue, isRipe } from '../../world/ripening'
import type { Battle, Pickup } from '../../world/state'
import type { Frame } from '../frame'
import type { EffectPart } from './effectPart'
import { facetShaded } from './geometry'
import { createInstances } from './instances'
import { glowing, solidMaterial } from './materials'

const capacity = 400
const ripeSize = 1.3
const shades = new Map<object, Color>(gemTiers.map((tier) => [tier, glowing(tier.colour, 1.5)]))

export const createGems = (): EffectPart => {
  const gems = createInstances(facetShaded(new OctahedronGeometry(0.38).scale(1, 1.35, 1)), solidMaterial(), capacity)
  let clock = 0

  const addGem = (gem: Pickup, battle: Battle, beatPulse: number) => {
    const { position, isChasing } = gem
    const tier = gemTierOf(gemValue(battle, gem))
    const size = tier.size * (isRipe(battle, gem) ? ripeSize : 1)
    const offset = position.x * 1.7 + position.z * 2.3
    gems.add({
      x: position.x,
      y: 0.65 + Math.sin(clock * 3 + offset) * 0.12 + beatPulse * 0.22,
      z: position.z,
      yaw: clock * (isChasing ? 16 : 1.6) + offset,
      roll: isChasing ? 0.35 : 0,
      scaleX: size * (1 + beatPulse * 0.2),
      colour: shades.get(tier)!,
    })
  }

  return {
    objects: [gems.mesh],
    update({ battle, beatPulse, seconds }: Frame) {
      clock += seconds
      gems.begin()
      for (const pickup of battle.pickups) if (pickup.kind === 'gem') addGem(pickup, battle, beatPulse)
      gems.commit()
    },
  }
}
