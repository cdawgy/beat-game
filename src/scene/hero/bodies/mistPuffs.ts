import { Group, Mesh, MeshBasicMaterial } from 'three'
import { ball, part } from '../../creatures/parts'
import type { Motion } from './heroBody'

const count = 7
const beatsToFade = 2.6

export const createMistPuffs = (colour: string) => {
  const material = new MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.26, depthWrite: false })
  const puffs = Array.from({ length: count }, (_, index) => new Mesh(part(ball(0.34), colour, { stretch: [1.2, 0.55, 1.2], turn: [index, index * 2, 0] }), material))
  const group = new Group().add(...puffs)
  puffs.forEach((puff) => (puff.renderOrder = 6))

  return {
    group,
    material,
    drift({ elapsed, effort, nod, gust }: Motion) {
      puffs.forEach((puff, index) => {
        const age = (elapsed / beatsToFade + index / count) % 1
        const angle = index * 2.4
        const reach = 0.16 + age * 0.42
        puff.position.set(Math.sin(angle) * reach, 0.2 + Math.sin(age * Math.PI) * 0.12, Math.cos(angle) * reach - age * age * (0.3 + effort * 2 + gust * 1.1))
        puff.rotation.y = elapsed * 0.4 + index
        puff.scale.setScalar(Math.sin(age * Math.PI) * (0.85 + nod * 0.25) + 0.001)
      })
    },
  }
}
