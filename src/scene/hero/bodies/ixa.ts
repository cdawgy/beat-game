import { Mesh, type BufferGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, ixaOutfits, legGeometry, torsoGeometry } from './ixaOutfits'

const copperGlow = '#2a1408'

export const createIxaBody = (): HeroBody => {
  const finish = createFinish(copperGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)
  let lean = 0

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: cloak,
    dress(rank: number) {
      const outfit = ixaOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      legs.forEach((leg) => swap(leg, legGeometry(outfit)))
      finish.restingEmissive.set(copperGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => ixaOutfits[rank].lamp,
    move({ effort, stride, turning, nod, elapsed, seconds, gust }: Motion) {
      lean = easeToward(lean, Math.max(-1, Math.min(1, turning * 0.16)) * effort, 8, seconds)
      body.position.y = Math.abs(Math.sin(stride)) * 0.1 * effort - nod * 0.07 + Math.sin(elapsed * 1.7) * 0.02 * (1 - effort)
      body.rotation.x = 0.08 + effort * 0.24
      body.rotation.z = Math.sin(stride) * 0.04 * effort - lean * 0.26
      head.rotation.x = nod * 0.14 - effort * 0.18
      head.rotation.z = -body.rotation.z * 0.5
      cloak.rotation.x = 0.12 + effort * 0.75 + gust * 0.2 + Math.sin(stride * 2) * 0.1 * effort + nod * 0.06
      cloak.rotation.z = Math.sin(elapsed * 1.6) * 0.035 + lean * 0.15
      legs.forEach((leg, index) => {
        const phase = stride + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.95 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.14 * effort + body.position.y * 0.5
      })
    },
  }
}
