import { BoxGeometry, Color, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { hitsToBreakShell, type Throne } from '../../../world/fallingStars/state'
import { heightAt } from '../../../world/mapOf'
import type { Point } from '../../../world/maths'
import type { RealmMap } from '../../../world/realmMap'
import { burst } from '../../effects/burst'
import { glowing } from '../../effects/materials'
import { createParticlePool } from '../../effects/particlePool'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { standing } from '../../quest/questPiece'
import { createPropMaterials, type PropMaterials } from '../../world/instances'
import { box, buildProp, cone, gem, glow, tube } from '../../world/parts'

const shellRadius = 2.8
const shellHeight = 1.9
const ringRadius = 5
const crackSteps = 7
const shardFrom = glowing('#ffe9a8', 2)
const shardTo = glowing('#7a5cc8', 1)

const createThrone = () =>
  buildProp([
    tube('#3a2c34', 1.9, 2.2, 0.5, [0, 0.25, 0], undefined, 8),
    box('#7a2c5a', [1.7, 0.6, 1.4], [0, 0.8, 0.1]),
    box('#c8952c', [1.8, 3, 0.4], [0, 2, -0.75]),
    box('#7a2c5a', [1.2, 2.2, 0.15], [0, 2.1, -0.5]),
    ...[-1, 1].flatMap((side) => [box('#c8952c', [0.35, 1, 1.5], [side * 1.05, 1, 0.1]), gem('#ffd860', [0.25, 0.3, 0.25], [side * 1.05, 1.75, 0.8])]),
    ...[-0.7, 0, 0.7].map((along) => cone('#e8b840', 0.28, along ? 0.7 : 1, [along, along ? 3.85 : 4, -0.75])),
    glow(gem('#ffc830', [0.3, 0.42, 0.3], [0, 2.9, -0.35])),
  ])

const onShell = (turn: number, tilt: number) => new Vector3(Math.cos(tilt) * Math.sin(turn), Math.sin(tilt), Math.cos(tilt) * Math.cos(turn)).multiplyScalar(shellRadius * 0.99)

const crackFrom = (turn: number) => {
  const pieces: BoxGeometry[] = []
  let previous = onShell(turn, 1.1)
  for (let step = 1; step <= crackSteps; step++) {
    const next = onShell(turn + (step % 2 ? 0.2 : -0.12) + step * 0.05, 1.1 - step * 0.22)
    const along = new Vector3().subVectors(next, previous)
    const piece = new BoxGeometry(0.1, 0.1, along.length())
    piece.lookAt(along.clone().normalize())
    const middle = previous.clone().add(next).multiplyScalar(0.5)
    pieces.push(piece.translate(middle.x, middle.y, middle.z))
    previous = next
  }
  return pieces
}

const createCracks = (turns: number[]) =>
  new Mesh(mergeGeometries(turns.flatMap(crackFrom)), new MeshBasicMaterial({ color: new Color('#ffd040').multiplyScalar(1.6) }))

const createThronePiece = (map: RealmMap, position: Point, materials: PropMaterials) => {
  const floor = heightAt(map, position)
  const seat = standing(createThrone(), materials)
  const shellMaterial = new MeshLambertMaterial({ color: '#7448e0', emissive: '#ffb020', emissiveIntensity: 0, transparent: true, opacity: 0.46, flatShading: true, depthWrite: false })
  const shell = new Mesh(new IcosahedronGeometry(shellRadius, 1), shellMaterial)
  const cracks = [createCracks([0.3, 2.5, 4.4]), createCracks([1.3, 3.5, 5.5])]
  const casing = new Group().add(shell, ...cracks)
  casing.position.y = shellHeight
  const pipShape = new OctahedronGeometry(0.34).scale(1, 1.4, 1)
  const pips = Array.from({ length: hitsToBreakShell }, (_, index) => {
    const pip = new Mesh(pipShape, new MeshBasicMaterial({ color: new Color('#ffd040').multiplyScalar(1.4) }))
    pip.position.set((index - (hitsToBreakShell - 1) / 2) * 0.95, shellHeight + shellRadius + 0.9, 0)
    return pip
  })
  const throne = new Group().add(seat, casing, ...pips)
  throne.position.set(position.x, floor, position.z)
  const ring = createGroundRing('#ffc030', position.x, position.z, ringRadius)

  return {
    group: new Group().add(throne, ring.mesh),
    update({ elapsed, beatPulse }: Frame, hitsLeft: number) {
      const isDown = hitsLeft <= 0
      const taken = hitsToBreakShell - hitsLeft
      casing.visible = !isDown
      cracks.forEach((crack, index) => (crack.visible = taken > index))
      shellMaterial.emissiveIntensity = taken * (0.22 + beatPulse * 0.18)
      pips.forEach((pip, index) => {
        pip.visible = index < hitsLeft
        pip.rotation.y = elapsed
      })
      seat.rotation.z = isDown ? 1.3 : 0
      seat.position.set(isDown ? 1.6 : 0, isDown ? 0.9 : 0, 0)
      ring.uniforms.filled.value = isDown ? 0 : taken / hitsToBreakShell
      ring.uniforms.brightness.value = isDown ? 0.2 : 0.55 + beatPulse * 0.25
    },
  }
}

export const createThrones = (map: RealmMap, thrones: Throne[]) => {
  const materials = createPropMaterials()
  const pieces = thrones.map(({ position }) => createThronePiece(map, position, materials))
  const shards = createParticlePool(160)

  return {
    group: new Group().add(...pieces.map((piece) => piece.group), shards.mesh),
    shatter(position: Point, count: number) {
      burst(shards, { x: position.x, y: shellHeight, z: position.z, count, speed: 14, lift: 9, life: 1, size: 0.6, from: shardFrom, to: shardTo, spread: shellRadius })
    },
    update(frame: Frame) {
      materials.glow.color.setScalar(0.85 + frame.beatPulse * 0.5)
      thrones.forEach(({ hitsLeft }, index) => pieces[index].update(frame, frame.battle.quest.landmarksDone[index] ? 0 : hitsLeft))
      shards.update(frame.seconds)
    },
  }
}
