import { Mesh, type BufferGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, legGeometry, neveOutfits, torsoGeometry } from './neveOutfits'

const frostGlow = '#101c30'

export const createNeveBody = (): HeroBody => {
  const finish = createFinish(frostGlow)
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
      const outfit = neveOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      legs.forEach((leg) => swap(leg, legGeometry(outfit)))
      finish.restingEmissive.set(frostGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => neveOutfits[rank].lamp,
    move({ effort, stride, turning, nod, elapsed, seconds, gust }: Motion) {
      lean = easeToward(lean, Math.max(-1, Math.min(1, turning * 0.16)) * effort, 6, seconds)
      body.position.y = Math.abs(Math.sin(stride)) * 0.04 * effort - nod * 0.04 + Math.sin(elapsed * 1.1) * 0.012 * (1 - effort)
      body.rotation.x = effort * 0.1
      body.rotation.z = -lean * 0.14
      head.rotation.x = nod * 0.1 + 0.06 * (1 - effort)
      head.rotation.z = -body.rotation.z * 0.5
      cloak.rotation.x = 0.1 + effort * 0.55 + gust * 0.25 + nod * 0.04
      cloak.rotation.z = Math.sin(elapsed * 1.2) * 0.02 + lean * 0.12
      legs.forEach((leg, index) => {
        const phase = stride + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.55 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.08 * effort + body.position.y * 0.5
      })
    },
  }
}
