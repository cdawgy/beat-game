import { Mesh, type BufferGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, legGeometry, tailGeometry, tailRoot, tansyOutfits, torsoGeometry } from './tansyOutfits'

const copperGlow = '#2a1408'
const tailSpring = 34
const tailDamping = 4.5

export const createTansyBody = (): HeroBody => {
  const finish = createFinish(copperGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)
  const tail = attach(head, skin(), tailRoot.x, tailRoot.y, tailRoot.z)
  let lean = 0
  let swing = 0
  let swingSpeed = 0

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: cloak,
    dress(rank: number) {
      const outfit = tansyOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(tail, tailGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, rank, index ? 1 : -1)))
      finish.restingEmissive.set(copperGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => tansyOutfits[rank].lamp,
    move({ effort, stride, turning, nod, elapsed, seconds }: Motion) {
      lean = easeToward(lean, Math.max(-1, Math.min(1, turning * 0.18)) * effort, 9, seconds)
      const skip = Math.abs(Math.sin(stride))
      swingSpeed += ((effort * 0.5 + skip * effort * 0.35 + nod * 0.2 - swing) * tailSpring - swingSpeed * tailDamping) * seconds
      swing += swingSpeed * seconds
      body.position.y = skip * 0.26 * effort - nod * 0.1
      body.rotation.x = 0.02 + effort * 0.22
      body.rotation.z = Math.sin(stride) * 0.09 * effort - lean * 0.3
      body.rotation.y = Math.sin(stride) * 0.22 * effort
      head.rotation.x = nod * 0.18 - effort * 0.14
      head.rotation.z = -body.rotation.z * 0.6
      tail.rotation.x = swing * 0.6
      tail.rotation.y = Math.sin(elapsed * 2.1) * 0.08 - Math.sin(stride) * 0.3 * effort - lean * 0.5
      cloak.rotation.x = 0.18 + effort * 0.85 + Math.sin(stride * 2) * 0.14 * effort + nod * 0.08
      cloak.rotation.z = Math.sin(elapsed * 1.6) * 0.05
      legs.forEach((leg, index) => {
        const phase = stride + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 1.0 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.18 * effort + body.position.y * 0.5
      })
    },
  }
}
