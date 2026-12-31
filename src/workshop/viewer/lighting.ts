import { Color, DirectionalLight, HemisphereLight, type Scene } from 'three'
import type { Atmosphere } from '../../scene/world/atmosphere'

export const createLighting = (scene: Scene) => {
  const sky = new HemisphereLight()
  const sun = new DirectionalLight()
  sun.position.set(-10, 20, 8)
  const background = new Color()
  scene.background = background
  scene.add(sky, sun)

  return (atmosphere: Atmosphere) => {
    background.set(atmosphere.background)
    sky.color.set(atmosphere.skyColour)
    sky.groundColor.set(atmosphere.groundColour)
    sky.intensity = atmosphere.skyBrightness
    sun.color.set(atmosphere.sunColour)
    sun.intensity = atmosphere.sunBrightness
  }
}
