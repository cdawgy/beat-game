import { Mesh, type BufferGeometry } from 'three'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, legGeometry, osricOutfits, torsoGeometry } from './osricOutfits'

const inkGlow = '#1c1608'
const dodder = 0.82

export const createOsricBody = (): HeroBody => {
  const finish = createFinish(inkGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: null,
    dress(rank: number) {
      const outfit = osricOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, index ? 1 : -1)))
      finish.restingEmissive.set(inkGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => osricOutfits[rank].lamp,
    move({ effort, stride, nod, elapsed }: Motion) {
      const shuffle = stride * dodder
      const sway = Math.sin(shuffle) * effort
      body.position.y = Math.abs(Math.sin(shuffle)) * 0.07 * effort - nod * 0.09
      body.rotation.x = 0.14 + effort * 0.1
      body.rotation.z = sway * 0.08
      head.rotation.x = nod * 0.16 - 0.1 + Math.sin(elapsed * 0.9) * 0.03
      head.rotation.y = Math.sin(elapsed * 0.5) * 0.12 * (1 - effort)
      cloak.rotation.x = 0.08 + effort * 0.3 + nod * 0.05
      legs.forEach((leg, index) => {
        const phase = shuffle + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.42 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.08 * effort
      })
    },
  }
}
