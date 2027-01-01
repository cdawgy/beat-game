import { Color, Euler, Group, Matrix4, Quaternion, Vector3, type BufferGeometry, type Material } from 'three'
import { addFlapWeights, type Creature } from '../creature'
import { createHerd, prepareForHerd, type Herd } from '../herd'
import { combine, type Triple } from '../parts'
import type { Blend } from './blend'
import { jointOf, root, trunk, type Rig } from './rig'

const piecesByJoint = ({ build, scale = 1, wings }: Creature, { joints }: Rig) => {
  const gathered = new Map<string, BufferGeometry[]>()
  for (const part of build()) gathered.set(jointOf(part), [...(gathered.get(jointOf(part)) ?? []), part])
  return [...gathered].map(([name, parts]) => {
    const geometry = combine(parts)
    addFlapWeights(geometry, wings)
    const at = name === trunk ? ([0, 0, 0] as Triple) : joints[name].at
    geometry.translate(-at[0], -at[1], -at[2]).scale(scale, scale, scale)
    return { name, geometry }
  })
}

const orderedJoints = ({ joints }: Rig) => {
  const ordered: string[] = []
  const add = (name: string) => {
    if (ordered.includes(name)) return
    const { on } = joints[name]
    if (on) add(on)
    ordered.push(name)
  }
  Object.keys(joints).forEach(add)
  return ordered
}

export const createRiggedHerd = (creature: Creature, rig: Rig, skin: Material, capacity: number) => {
  const group = new Group()
  const scale = creature.scale ?? 1
  const herds = new Map<string, Herd>()
  for (const { name, geometry } of piecesByJoint(creature, rig)) {
    const herd = createHerd({ creature, geometry: prepareForHerd(geometry, capacity), height: 0 }, skin, capacity)
    herds.set(name, herd)
    group.add(herd.mesh)
  }
  const order = orderedJoints(rig)
  const placed = new Map<string, Matrix4>([trunk, ...order].map((name) => [name, new Matrix4()]))
  const euler = new Euler(0, 0, 0, 'YXZ')
  const turn = new Quaternion()
  const at = new Vector3()
  const stretch = new Vector3()
  const local = new Matrix4()
  const shade = new Color()
  const worldSpot = new Vector3()

  const placeJoint = (name: string, blend: Blend, body: Matrix4, size: number, heightAt: (x: number, z: number) => number) => {
    const { at: pivot, on } = rig.joints[name]
    const from = on ? rig.joints[on].at : ([0, 0, 0] as Triple)
    const pose = blend.of(name)
    at.set(pivot[0] - from[0] + pose.shift[0], pivot[1] - from[1] + pose.shift[1], pivot[2] - from[2] + pose.shift[2]).multiplyScalar(scale)
    turn.setFromEuler(euler.set(...pose.turn))
    stretch.set(...pose.stretch).clampScalar(0.0001, 20)
    local.compose(at, turn, stretch)
    const matrix = placed.get(name)!
    matrix.multiplyMatrices(on ? placed.get(on)! : body, local)
    if (pose.away <= 0.001) return
    const [x, y, z] = pose.at.map((total) => total / pose.away)
    worldSpot.setFromMatrixPosition(matrix).lerp(at.set(x, y * size + heightAt(x, z), z), Math.min(1, pose.away))
    matrix.setPosition(worldSpot)
  }

  return {
    group,
    clear: () => herds.forEach((herd) => herd.clear()),
    commit: () => herds.forEach((herd) => herd.commit()),
    matrixOf: (name: string) => placed.get(name)!,
    add(body: Matrix4, blend: Blend, size: number, tint: Color, flash: number, glowStrength: number, heightAt: (x: number, z: number) => number, fallen: (name: string) => Matrix4 | null) {
      placed.get(trunk)!.copy(body)
      for (const name of order) placeJoint(name, blend, body, size, heightAt)
      const glowOfAll = blend.of(root).glow
      herds.forEach((herd, name) => herd.add(fallen(name) ?? placed.get(name)!, shade.copy(tint).multiplyScalar(1 + (glowOfAll + blend.of(name).glow) * glowStrength), flash))
    },
    dispose() {
      herds.forEach((herd) => {
        herd.mesh.geometry.dispose()
        herd.mesh.dispose()
      })
    },
  }
}

export type RiggedHerd = ReturnType<typeof createRiggedHerd>
