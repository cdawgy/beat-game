import { AdditiveBlending, Color, MeshBasicMaterial } from 'three'

export const glowMaterial = (opacity = 1) =>
  new MeshBasicMaterial({ transparent: true, opacity, blending: AdditiveBlending, depthWrite: false })

export const solidMaterial = () => new MeshBasicMaterial({ vertexColors: true })

export const glowing = (hex: string, strength: number) => new Color(hex).multiplyScalar(strength)
