import { Mesh, type BufferGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, legGeometry, remyOutfits, shadowGeometry, torsoGeometry } from './remyOutfits'

const tealGlow = '#08222a'

export const createRemyBody = (): HeroBody => {
  const finish = createFinish(tealGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)
  const shadow = attach(anatomy.figure, skin(), 0, 0.04, 0.25)
  let lean = 0
  let lead = 0

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: cloak,
    dress(rank: number) {
      const outfit = remyOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      swap(shadow, shadowGeometry(outfit))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, index ? 1 : -1)))
      finish.restingEmissive.set(tealGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => remyOutfits[rank].lamp,
    move({ effort, stride, turning, nod, elapsed, seconds }: Motion) {
      lean = easeToward(lean, Math.max(-1, Math.min(1, turning * 0.2)) * effort, 10, seconds)
      lead = easeToward(lead, effort, 6, seconds)
      body.position.y = Math.abs(Math.sin(stride)) * 0.14 * effort - nod * 0.1
      body.rotation.x = 0.04 + effort * 0.3
      body.rotation.z = -lean * 0.4 + Math.sin(stride) * 0.05 * effort
      head.rotation.x = nod * 0.18 - effort * 0.22
      head.rotation.z = Math.sin(elapsed * 1.3) * 0.08 * (1 - effort) - body.rotation.z * 0.5
      cloak.rotation.x = 0.12 + effort * 0.9 + Math.sin(stride * 2) * 0.1 * effort + nod * 0.08
      cloak.rotation.z = Math.sin(elapsed * 1.5) * 0.04 - lean * 0.2
      legs.forEach((leg, index) => {
        const phase = stride + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 1.05 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.2 * effort + body.position.y * 0.5
      })
      shadow.position.z = 0.25 + lead * 0.7 + Math.sin(elapsed * 2.2) * 0.04
      shadow.rotation.y = lean * 0.5 + Math.sin(elapsed * 0.9) * 0.07 * (1 - effort)
      shadow.scale.z = 1 + lead * 0.25
    },
  }
}
