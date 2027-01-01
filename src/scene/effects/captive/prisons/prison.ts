import type { Group } from 'three'
import type { Captive } from '../../../../world/captive'
import type { Frame } from '../../../frame'
import type { PropMaterials } from '../../../world/instances'

export type Prison = {
  group: Group
  update?: (captive: Captive, frame: Frame) => void
  rubble?: string[]
  skin?: (share: number) => number
  turnsPerBar?: number
  slump?: number
}

export type PrisonPlace = { captive: Captive; floor: number; materials: PropMaterials }
export type PrisonBuilder = (place: PrisonPlace) => Prison
