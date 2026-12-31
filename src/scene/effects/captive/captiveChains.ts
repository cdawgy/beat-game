import { MeshStandardMaterial, TorusGeometry, Vector3, type Color } from 'three'
import { createInstances } from '../instances'
import { createParticlePool } from '../particlePool'
import { glowing } from '../materials'

const linksPerChain = 13
const chainsHeld = 4
const iron = glowing('#71839c', 1)
const heated = glowing('#59fff0', 1.5)

const linkShape = () => new TorusGeometry(0.17, 0.05, 4, 6).scale(0.75, 1.2, 1)
const linkMaterial = () => new MeshStandardMaterial({ flatShading: true, roughness: 0.4, metalness: 0.3, emissive: '#0c2430' })

export type Chain = { from: Vector3; to: Vector3 }

export const createCaptiveChains = () => {
  const links = createInstances(linkShape(), linkMaterial(), linksPerChain * chainsHeld)
  const flying = createParticlePool(linksPerChain * chainsHeld, linkShape(), linkMaterial())
  const place = new Vector3()
  const along = new Vector3()
  const tint = iron.clone() as Color

  const eachLink = (chains: Chain[], visit: (order: number, chain: Chain) => void) =>
    chains.forEach((chain) => {
      for (let order = 0; order < linksPerChain; order++) {
        place.lerpVectors(chain.from, chain.to, order / (linksPerChain - 1))
        visit(order, chain)
      }
    })

  return {
    objects: [links.mesh, flying.mesh],
    hold(chains: Chain[], strain: number, elapsed: number) {
      links.begin()
      eachLink(chains, (order, { from, to }) => {
        along.subVectors(to, from)
        const middle = Math.sin((order / (linksPerChain - 1)) * Math.PI)
        const quiver = Math.sin(elapsed * 47 + order * 1.9) * 0.07 * strain * middle
        const yaw = Math.atan2(along.x, along.z)
        tint.lerpColors(iron, heated, strain * (0.25 + 0.75 * order / linksPerChain))
        links.add({ x: place.x + quiver, y: place.y - middle * 0.2 * (1 - strain), z: place.z, yaw, pitch: Math.acos(along.y / along.length()), roll: order % 2 ? Math.PI / 2 : 0, colour: tint })
      })
      links.commit()
    },
    snap(chains: Chain[], { x, z }: { x: number; z: number }) {
      eachLink(chains, (order) => {
        const away = Math.hypot(place.x - x, place.z - z) || 1
        const pace = 5 + Math.random() * 8
        flying.emit({ x: place.x, y: place.y, z: place.z, velocityX: ((place.x - x) / away) * pace, velocityY: 6 + Math.random() * 8, velocityZ: ((place.z - z) / away) * pace, life: 1.1 + Math.random() * 0.7, size: 1.1, gravity: 24, drag: 0.5, from: order % 3 ? iron : heated, to: iron })
      })
    },
    release() {
      links.begin()
      links.commit()
    },
    update: flying.update,
    clear: flying.clear,
  }
}
