import { Color } from 'three'
import type { WeaponId } from '../../../world/arsenal'
import type { Battle, Flyer } from '../../../world/state'

type Layer = { begin(): void; commit(): void }

export const refill = (layers: Layer[], draw: () => void) => {
  layers.forEach((layer) => layer.begin())
  draw()
  layers.forEach((layer) => layer.commit())
}

export const flyersOf = (battle: Battle, weapon: WeaponId) => battle.flyers.filter((flyer) => flyer.weapon === weapon)
export const placedOf = (battle: Battle, weapon: WeaponId) => battle.placed.filter((placed) => placed.weapon === weapon)
export const madeBy = <Made extends { weapon: WeaponId }>(made: Made[], weapon: WeaponId) => made.filter((each) => each.weapon === weapon)

export const createRoster = <Member extends object>() => {
  let known = new Set<Member>()
  return {
    meet(present: Member[], onDeparture: (member: Member) => void) {
      const current = new Set(present)
      for (const member of known) if (!current.has(member)) onDeparture(member)
      known = current
    },
    clear: () => known.clear(),
  }
}

export const happensThisFrame = (perSecond: number, seconds: number) => Math.random() < perSecond * seconds
const dimmedColour = new Color()
export const calmFor = (present: number, comfortable: number) => Math.min(1, Math.sqrt(comfortable / Math.max(1, present)))
export const dimmed = (colour: Color, share: number) => dimmedColour.copy(colour).multiplyScalar(share)
export const between = (low: number, high: number) => low + Math.random() * (high - low)
export const easeOut = (share: number) => 1 - (1 - share) ** 3
export const overshoot = (share: number) => 1 + 2.7 * (share - 1) ** 3 + 1.7 * (share - 1) ** 2

export const nearnessOf = ({ position, target }: Flyer) => (target ? Math.min(1, Math.hypot(target.position.x - position.x, target.position.z - position.z) / 8) : 1)
