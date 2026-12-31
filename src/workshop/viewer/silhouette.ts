import { Mesh, MeshBasicMaterial } from 'three'
import { createWandererBody } from '../../scene/hero/bodies/wanderer'

const figureScale = 1.15

export const createSilhouette = () => {
  const { anatomy, dress } = createWandererBody()
  dress(0)
  const shade = new MeshBasicMaterial({ color: '#8d93b8', transparent: true, opacity: 0.28, depthWrite: false })
  anatomy.figure.traverse((child) => {
    if (child instanceof Mesh) child.material = shade
  })
  anatomy.figure.scale.setScalar(figureScale)
  return anatomy.figure
}
