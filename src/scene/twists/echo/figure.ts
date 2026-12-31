import { Mesh, MeshStandardMaterial } from 'three'
import { buildProp, cone, gem, rock } from '../../world/parts'

export const createEchoFigure = () => {
  const { solid } = buildProp([
    cone('#b8ccea', 0.62, 1.5, [0, 0.8, 0], undefined, 7),
    gem('#dce8ff', [0.46, 0.5, 0.34], [0, 1.55, 0]),
    rock('#f2f7ff', [0.3, 0.34, 0.3], [0, 2.2, 0]),
    gem('#9db4dc', [0.22, 0.3, 0.22], [0.55, 1.7, 0]),
    gem('#9db4dc', [0.22, 0.3, 0.22], [-0.55, 1.7, 0]),
    gem('#ffffff', [0.09, 0.09, 0.2], [0, 2.2, 0.3]),
  ])
  const material = new MeshStandardMaterial({ vertexColors: true, flatShading: true, emissive: '#42608f', transparent: true })
  const mesh = new Mesh(solid!, material)
  mesh.renderOrder = 6
  mesh.visible = false
  return { mesh, material }
}
