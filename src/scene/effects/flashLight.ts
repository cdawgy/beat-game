import { PointLight, type Color } from 'three'
import type { Frame } from '../frame'
import { groundHeight } from '../terrain/ground'
import type { EffectPart } from './effectPart'

const brightness = 14
const fadeRate = 14

export const createFlashLight = () => {
  const light = new PointLight('#ffffff', 0, 18)

  return {
    objects: [light],
    flash(x: number, z: number, colour: Color) {
      light.position.set(x, groundHeight(x, z) + 3, z)
      light.color.copy(colour).multiplyScalar(0.5)
      light.intensity = brightness
    },
    update({ seconds }: Frame) {
      light.intensity *= Math.exp(-fadeRate * seconds)
    },
    clear() {
      light.intensity = 0
    },
  } satisfies EffectPart & { flash(x: number, z: number, colour: Color): void }
}

export type FlashLight = ReturnType<typeof createFlashLight>
