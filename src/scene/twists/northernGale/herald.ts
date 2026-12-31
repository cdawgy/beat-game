import { BoxGeometry, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'
import type { Point } from '../../../world/maths'
import type { NorthernGaleState } from '../../../world/twists/northernGale/state'
import type { Frame } from '../../frame'
import { createInstances, yawTowards } from '../../effects/instances'
import { groundHeight } from '../../terrain/ground'
import { ink, open, turning } from './colours'
import { place } from './placing'

const ribbons = [{ colour: '#7affb0', aside: -9, height: 9, wave: 1.8 }, { colour: '#c08aff', aside: 2, height: 10.5, wave: 2.4 }, { colour: '#6affea', aside: 11, height: 9.6, wave: 1.4 }]
const length = 46
const arrows = 3

const ribbonGeometry = (wave: number) => {
  const geometry = new PlaneGeometry(1.8, length, 1, 32).rotateX(Math.PI / 2)
  const places = geometry.attributes.position
  for (let index = 0; index < places.count; index++) {
    const along = places.getZ(index) / length + 0.5
    places.setX(index, places.getX(index) * (1 - along * 0.92) + Math.sin(along * 9) * wave)
  }
  return geometry
}

export const createHerald = () => {
  const group = new Group()
  const curtains = ribbons.map(({ colour, aside, height, wave }) => {
    const mesh = new Mesh(ribbonGeometry(wave), new MeshBasicMaterial({ color: new Color(colour), transparent: true, depthWrite: false, side: DoubleSide }))
    mesh.renderOrder = 12
    mesh.visible = false
    group.add(mesh)
    return { mesh, aside, height }
  })
  const chevrons = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), arrows * 4)
  group.add(chevrons.mesh)
  let bearing = 0

  const pointAhead = (player: Point, yaw: number, colour: Color, lit: number) => {
    for (let step = 0; step < arrows; step++) {
      const reach = 4.6 + step * 2.3
      const size = step === lit ? 1.35 : 1
      for (let side = -1; side <= 1; side += 2) {
        const bent = yaw + side * 0.85
        const x = player.x + Math.sin(yaw) * reach - Math.sin(bent) * 0.8 * size
        const z = player.z + Math.cos(yaw) * reach - Math.cos(bent) * 0.8 * size
        chevrons.add(place(x, 0.2, z, bent, 0.75 * size, 0.08, 2.1 * size, ink))
        chevrons.add(place(x, 0.26, z, bent, 0.4 * size, 0.08, 1.8 * size, colour))
      }
    }
  }

  return {
    group,
    update(state: NorthernGaleState, { player: { position }, seconds, elapsed }: Frame, isCalm: boolean) {
      const phase = state.clock.phase?.name
      const isWarning = phase === 'build' || state.isTurning
      const target = yawTowards(state.isTurning || phase === 'build' ? state.nextHeading : state.heading)
      const short = Math.atan2(Math.sin(target - bearing), Math.cos(target - bearing))
      bearing += isCalm ? short : short * Math.min(1, seconds * 3)
      const opacity = isWarning ? 0.26 : state.strength * 0.07
      const sin = Math.sin(bearing)
      const cos = Math.cos(bearing)
      const ground = groundHeight(position.x, position.z)
      for (let index = 0; index < curtains.length; index++) {
        const { mesh, aside, height } = curtains[index]
        mesh.visible = opacity > 0.01
        if (!mesh.visible) continue
        const sway = isCalm ? 0 : Math.sin(elapsed * 0.7 + index * 2) * 1.2
        mesh.position.set(position.x + cos * (aside + sway), ground + height, position.z - sin * (aside + sway))
        mesh.rotation.y = bearing
        mesh.material.opacity = opacity
      }
      chevrons.begin()
      if (isWarning) pointAhead(position, target, state.isTurning ? turning : open, isCalm ? -1 : Math.floor(state.clock.time * 4) % arrows)
      chevrons.commit()
    },
  }
}
