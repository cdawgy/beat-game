import { Mesh, type BufferGeometry, type Material } from 'three'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakLight, cloakSolid, headLight, headSolid, legLight, legSolid, torsoLight, torsoSolid, twainOutfits } from './twainOutfits'

const silverGlow = '#141c34'

export const createTwainBody = (): HeroBody => {
  const finish = createFinish(silverGlow)
  const skin = (material: Material = finish.solid) => new Mesh(undefined, material)
  const drawn = () => skin(finish.radiant)
  const cloak = skin()
  let legCount = 0
  const anatomy = createAnatomy(cloak, () => (legCount++ ? skin() : drawn()))
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const tracedTorso = attach(body, drawn(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)
  const tracedFace = attach(head, drawn(), 0, 0, 0)
  const tracedCloak = attach(cloak, drawn(), 0, 0, 0)

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: cloak,
    dress(rank: number) {
      const outfit = twainOutfits[rank]
      swap(torso, torsoSolid(outfit, rank))
      swap(tracedTorso, torsoLight(outfit, rank))
      swap(face, headSolid(outfit, rank))
      swap(tracedFace, headLight(outfit, rank))
      swap(cloak, cloakSolid(outfit, rank))
      swap(tracedCloak, cloakLight(outfit, rank))
      legs.forEach((leg, index) => swap(leg as Mesh, index ? legSolid(outfit) : legLight(outfit)))
      finish.restingEmissive.set(silverGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => twainOutfits[rank].lamp,
    move({ effort, stride, nod, elapsed }: Motion) {
      body.position.y = Math.abs(Math.sin(stride)) * 0.18 * effort - nod * 0.09
      body.rotation.x = effort * 0.14
      body.rotation.z = Math.sin(stride) * 0.06 * effort
      head.rotation.x = nod * 0.18
      cloak.rotation.x = 0.16 + effort * 0.65 + Math.sin(stride * 2) * 0.09 * effort + nod * 0.07
      const shimmer = 1 + Math.sin(elapsed * 5) * 0.012 + nod * 0.03
      tracedTorso.scale.x = shimmer
      tracedFace.scale.x = shimmer
      legs.forEach((leg, index) => (leg.rotation.x = Math.sin(stride + index * Math.PI) * 0.85 * effort))
    },
  }
}
