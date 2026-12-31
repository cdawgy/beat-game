import { Color, DynamicDrawUsage, IcosahedronGeometry, InstancedMesh, MeshBasicMaterial, Object3D, Vector3 } from 'three'

export type ShardKind = { colours: string[]; glow: number; from: number; until: number; seconds: number; drag: number; rise: number }

type Shard = { kind: ShardKind; colours: Color[]; place: Vector3; velocity: Vector3; age: number; spin: number }

export const createShards = (capacity: number) => {
  const mesh = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshBasicMaterial({ fog: false }), capacity)
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.frustumCulled = false
  mesh.count = 0
  mesh.setColorAt(0, new Color())
  const palettes = new Map<ShardKind, Color[]>()
  const shards: Shard[] = []
  const puppet = new Object3D()
  const tint = new Color()
  let thrown = 0

  const paletteOf = (kind: ShardKind) => {
    const known = palettes.get(kind)
    if (known) return known
    const made = kind.colours.map((hex, index) => new Color(hex).multiplyScalar(index < 2 ? kind.glow : 1))
    palettes.set(kind, made)
    return made
  }

  return {
    mesh,
    throw(kind: ShardKind, place: Vector3, velocity: Vector3) {
      if (shards.length >= capacity) shards.shift()
      shards.push({ kind, colours: paletteOf(kind), place: place.clone(), velocity: velocity.clone(), age: 0, spin: thrown++ * 2.4 })
    },
    clear: () => shards.splice(0),
    update(seconds: number) {
      for (let index = shards.length - 1; index >= 0; index--) {
        const shard = shards[index]
        shard.age += seconds / shard.kind.seconds
        if (shard.age >= 1) {
          shards.splice(index, 1)
          continue
        }
        shard.velocity.multiplyScalar(Math.exp(-shard.kind.drag * seconds)).y += shard.kind.rise * seconds
        shard.place.addScaledVector(shard.velocity, seconds)
      }
      mesh.count = shards.length
      shards.forEach(({ kind, colours, place, age, spin }, index) => {
        const growth = kind.from + (kind.until - kind.from) * Math.sqrt(age)
        puppet.position.copy(place)
        puppet.rotation.set(spin + age * 3, spin * 1.7 + age * 2, 0)
        puppet.scale.setScalar(growth * Math.min(1, (1 - age) * 3))
        puppet.updateMatrix()
        mesh.setMatrixAt(index, puppet.matrix)
        const spot = age * (colours.length - 1)
        const step = Math.min(colours.length - 2, Math.floor(spot))
        mesh.setColorAt(index, tint.copy(colours[step]).lerp(colours[step + 1], spot - step))
      })
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    },
  }
}
