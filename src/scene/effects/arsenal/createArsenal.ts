import { weaponIds } from '../../../weapons/weaponList'
import type { Frame } from '../../frame'
import { weaponLooks } from '../../items/itemLooks'
import type { EffectPart } from '../effectPart'
import type { FlashLight } from '../flashLight'
import { createFrost } from './frost'
import { createExposure } from './exposure'
import { createKit } from './kit'
import { createRelicFlashes } from './relicFlashes'
import { dimmed } from './shared'

const attacks = [...weaponIds.map((id) => weaponLooks[id].effect).filter((effect) => effect !== 'shared'), createFrost, createRelicFlashes]

export const createArsenal = (flashLight: FlashLight): EffectPart => {
  const softenedLight: FlashLight = { ...flashLight, flash: (x, z, colour) => flashLight.flash(x, z, dimmed(colour, exposure.level())) }
  const kit = createKit(softenedLight)
  const parts = attacks.map((create) => create(kit))
  const objects = [...kit.objects, ...parts.flatMap((part) => part.objects)]
  const exposure = createExposure(objects)
  let heldBar = 0

  return {
    objects,
    react: (events, frame) => parts.forEach((part) => part.react?.(events, frame)),
    update(frame: Frame) {
      if (frame.seconds > 0) heldBar = frame.barPosition
      const heldFrame = { ...frame, barPosition: heldBar }
      exposure.settle(frame.battle, frame.seconds)
      kit.begin(frame.seconds)
      parts.forEach((part) => part.update(heldFrame))
      kit.commit(frame.seconds)
    },
    clear() {
      kit.clear()
      parts.forEach((part) => part.clear?.())
    },
  }
}
