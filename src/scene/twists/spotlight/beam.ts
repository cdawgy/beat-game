import { AdditiveBlending, Color, Group } from 'three'
import type { Light } from '../../../world/twists/spotlight/state'
import { groundAt } from '../../terrain/ground'
import { createCone } from './cone'
import { createDrape, shapes } from './pool'

export type Look = { fade: number; pulse: number; flare: number; promise: number }

const gold = new Color('#ffd35c')
const pale = new Color('#fff0c4')
const silver = new Color('#cfdcff')
const grey = new Color('#8fa4d8')

export const createBeam = () => {
  const disc = createDrape(shapes.disc(), 0.18, -3)
  const rim = createDrape(shapes.rim(), 0.24, -2)
  const teeth = createDrape(shapes.teeth(), 0.26, -2)
  const dashes = createDrape(shapes.dashes(), 0.24, -2)
  const cone = createCone()
  disc.material.blending = AdditiveBlending
  const parts = [disc, rim, teeth, dashes]

  return {
    group: new Group().add(...parts.map(({ mesh }) => mesh), cone.mesh),
    hide() {
      for (const part of parts) part.mesh.visible = false
      cone.mesh.visible = false
    },
    show({ position, radius, counts, isFalse }: Light, { fade, pulse, flare, promise }: Look) {
      const isShown = fade > 0.01
      const isReal = counts && !isFalse
      disc.mesh.visible = isShown && (isReal || isFalse)
      rim.mesh.visible = disc.mesh.visible
      teeth.mesh.visible = isShown && (isReal || promise > 0)
      dashes.mesh.visible = isShown && !isReal && !isFalse
      for (const part of parts) if (part.mesh.visible) part.lay(position, radius)
      disc.material.color.copy(isFalse ? silver : pale)
      disc.material.opacity = fade * (isFalse ? 0.07 : 0.1 + flare * 0.15)
      rim.material.color.copy(isFalse ? silver : gold)
      rim.material.opacity = fade * (isFalse ? 0.7 : 0.82 + pulse * 0.18)
      teeth.material.color.copy(gold)
      teeth.material.opacity = fade * (isReal ? 0.85 : promise * 0.8)
      dashes.material.color.copy(grey)
      dashes.material.opacity = fade * 0.75
      cone.shine(position.x, groundAt(position), position.z, radius, isReal ? gold : silver, fade * (isReal ? 0.13 + pulse * 0.03 + flare * 0.2 : isFalse ? 0.09 : 0))
    },
  }
}
