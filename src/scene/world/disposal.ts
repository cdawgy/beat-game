import { InstancedMesh, Mesh, Points, PointsMaterial, type Object3D } from 'three'

export const disposeAll = (root: Object3D) =>
  root.traverse((object) => {
    if (!(object instanceof Mesh || object instanceof Points)) return
    object.geometry.dispose()
    for (const material of [object.material].flat()) {
      if (material instanceof PointsMaterial) material.map?.dispose()
      material.dispose()
    }
    if (object instanceof InstancedMesh) object.dispose()
  })
