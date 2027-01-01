import { heightAt } from '../../../../world/mapOf'
import type { Point } from '../../../../world/maths'
import type { Captive } from '../../../../world/captive'
import { standing } from '../../../quest/questPiece'
import type { PropMaterials } from '../../../world/instances'
import type { Prop } from '../../../world/parts'

export const standAt = (prop: Prop, materials: PropMaterials, { cell }: Captive, { x, z }: Point, lift = 0) => {
  const piece = standing(prop, materials)
  piece.position.set(x, heightAt(cell.opened, { x, z }) + lift, z)
  return piece
}

export const beatOf = (barPosition: number) => Math.floor(barPosition * 4)
export const hopOn = (barPosition: number) => Math.sin(Math.min(1, ((barPosition * 4) % 1) * 1.7) * Math.PI)
