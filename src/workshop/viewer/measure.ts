import { AdditiveBlending, Box3, InstancedMesh, Mesh, Vector3, type Object3D } from 'three'

const isUnseen = (mesh: Mesh) => [mesh.material].flat().every((material) => material.transparent && material.opacity === 0)

const visibleMeshes = (root: Object3D) => {
  const meshes: Mesh[] = []
  root.traverseVisible((child) => {
    if (child instanceof Mesh && !child.userData.ignoreBounds && !isUnseen(child)) meshes.push(child)
  })
  return meshes
}

const isLight = (mesh: Mesh) => [mesh.material].flat().every((material) => material.blending === AdditiveBlending)

const trianglesIn = (mesh: Mesh) => {
  const { index, attributes, drawRange } = mesh.geometry
  const vertices = Math.min(index?.count ?? attributes.position.count, drawRange.count)
  return (vertices / 3) * (mesh instanceof InstancedMesh ? mesh.count : 1)
}

export const boundsOf = (root: Object3D) => {
  root.updateMatrixWorld(true)
  const bounds = new Box3()
  for (const mesh of visibleMeshes(root).filter((each) => !isLight(each))) {
    if (mesh instanceof InstancedMesh) {
      if (!mesh.count) continue
      mesh.computeBoundingBox()
      bounds.union(mesh.boundingBox!.clone().applyMatrix4(mesh.matrixWorld))
    } else bounds.expandByObject(mesh)
  }
  return bounds
}

export const describeModel = (root: Object3D) => {
  const triangles = visibleMeshes(root).reduce((sum, mesh) => sum + trianglesIn(mesh), 0)
  const size = boundsOf(root).getSize(new Vector3())
  return `${Math.round(triangles).toLocaleString()} triangles. ${size.x.toFixed(1)} wide, ${size.y.toFixed(1)} tall, ${size.z.toFixed(1)} deep`
}
