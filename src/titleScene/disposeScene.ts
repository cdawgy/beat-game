import { InstancedMesh, Light, Mesh, Points, SkinnedMesh, type Scene } from 'three'

export const disposeScene = (scene: Scene) => {
  scene.traverse((object) => {
    if (object instanceof Light) object.dispose()
    if (!(object instanceof Mesh || object instanceof Points)) return
    object.geometry.dispose()
    for (const material of [object.material].flat()) material.dispose()
    if (object instanceof InstancedMesh) object.dispose()
    if (object instanceof SkinnedMesh) object.skeleton.dispose()
  })
  scene.clear()
}
