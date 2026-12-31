import { BoxGeometry, CylinderGeometry, Group, MeshBasicMaterial, OctahedronGeometry } from 'three'
import { mapOf } from '../../../world/mapOf'
import { arenaStone } from '../../../world/twists/northernGale/fight'
import { lane } from '../../../world/twists/northernGale/plan'
import type { NorthernGaleState } from '../../../world/twists/northernGale/state'
import type { Frame } from '../../frame'
import { createInstances, yawTowards } from '../../effects/instances'
import { ink, open, ride, snow, stone, stoneLit, waiting } from './colours'
import { place } from './placing'

const height = 6
const mostGates = 3
const arenaHeight = 3.4
const marks = 7

export const createGates = () => {
  const pillars = createInstances(new CylinderGeometry(0.75, 1.45, 1, 6).translate(0, 0.5, 0), new MeshBasicMaterial(), mostGates * 2 + 5)
  const caps = createInstances(new OctahedronGeometry(0.85), new MeshBasicMaterial(), mostGates * 2 + 5)
  const flags = createInstances(new CylinderGeometry(0, 0.55, 1, 4).rotateX(Math.PI / 2).translate(0, 0, 0.5).scale(0.3, 1, 1), new MeshBasicMaterial(), mostGates * 2)
  const sills = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), mostGates * marks * 4 + 8)

  const layGate = (state: NorthernGaleState, index: number, frame: Frame, isCalm: boolean) => {
    const { position, axis, isOpen } = state.gates[index]
    const isNext = index === state.gate
    const colour = isOpen ? open : isNext ? ride : waiting
    const yaw = yawTowards(axis)
    const wind = yawTowards(state.heading)
    const lean = isCalm || state.strength <= 0 ? -0.9 : -0.1 - Math.sin(frame.elapsed * 9 + index) * 0.08
    for (let side = -1; side <= 1; side += 2) {
      const x = position.x + axis.z * lane.halfWidth * side
      const z = position.z - axis.x * lane.halfWidth * side
      pillars.add(place(x, 0, z, yaw, 1, height, 1, stone))
      caps.add(place(x, height + 0.6 + (isNext && !isCalm ? frame.beatPulse * 0.25 : 0), z, yaw, 1, 1.4, 1, colour))
      flags.add(place(x, height - 0.6, z, wind, 1.2, 1.2, isCalm ? 2 : 2 + state.strength * 1.4, colour, isCalm ? 0 : -lean * (state.strength > 0 ? 0.3 : 1)))
    }
    for (let mark = 0; mark < marks; mark++) {
      const aside = ((mark + 0.5) / marks - 0.5) * lane.halfWidth * 2
      const x = position.x + axis.z * aside
      const z = position.z - axis.x * aside
      sills.add(place(x, 0.16, z, yaw, 1.9, 0.08, 0.75, ink))
      sills.add(place(x, 0.22, z, yaw, 1.5, 0.08, 0.4, colour))
    }
    if (!isNext || isOpen) return
    for (let step = 1; step <= 3; step++) {
      const x = position.x - axis.x * step * 3.4
      const z = position.z - axis.z * step * 3.4
      for (let side = -1; side <= 1; side += 2) {
        const bent = yaw + side * 0.8
        const atX = x - Math.sin(bent) * 0.9
        const atZ = z - Math.cos(bent) * 0.9
        sills.add(place(atX, 0.18, atZ, bent, 0.85, 0.08, 2.4, ink))
        sills.add(place(atX, 0.24, atZ, bent, 0.45, 0.08, 2, ride))
      }
    }
  }

  const layArena = (state: NorthernGaleState, frame: Frame, isCalm: boolean) => {
    const { arena } = mapOf(frame.battle)
    for (let index = 0; index < state.stones; index++) {
      const { x, z } = arenaStone(arena, index)
      const isCracking = state.crackingUntil > 0 && index === state.stones - 1
      const shake = isCracking && !isCalm ? Math.sin(frame.elapsed * 30) * 0.08 : 0
      pillars.add(place(x, 0, z, index, 1.15, arenaHeight, 1.15, isCracking ? stoneLit : stone, 0, shake))
      caps.add(place(x, arenaHeight + 0.2, z, index, 1.2, 0.5, 1.2, isCracking ? ride : snow))
    }
  }

  return {
    group: new Group().add(pillars.mesh, caps.mesh, flags.mesh, sills.mesh),
    update(state: NorthernGaleState, frame: Frame, isCalm: boolean) {
      pillars.begin()
      caps.begin()
      flags.begin()
      sills.begin()
      for (let index = 0; index < state.gates.length; index++) layGate(state, index, frame, isCalm)
      if (state.isFighting) layArena(state, frame, isCalm)
      pillars.commit()
      caps.commit()
      flags.commit()
      sills.commit()
    },
  }
}
