import { Group, type Object3D } from 'three'

export const attach = <Part extends Object3D>(parent: Object3D, child: Part, x: number, y: number, z: number) => {
  child.position.set(x, y, z)
  parent.add(child)
  return child
}

export const createAnatomy = <Cloak extends Object3D, Leg extends Object3D>(cloak: Cloak, createLeg: () => Leg) => {
  const figure = new Group()
  const body = new Group()
  const aura = new Group()
  const head = attach(body, new Group(), 0, 1.95, 0)
  attach(body, cloak, 0, 1.6, -0.34)
  const legs = [-0.2, 0.2].map((x) => attach(figure, createLeg(), x, 0.66, 0))
  const hammerHand = attach(body, new Group(), -0.72, 0.98, 0.28)
  const bowArm = attach(body, new Group(), 0.82, 1.15, 0.2)
  figure.add(body, aura)
  return { figure, body, head, cloak, legs, aura, hammerHand, bowArm }
}

export type Anatomy = ReturnType<typeof createAnatomy<Object3D, Object3D>>
