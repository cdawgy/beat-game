import { BoxGeometry, BufferGeometry, Color, ConeGeometry, Float32BufferAttribute, Group, IcosahedronGeometry, MeshBasicMaterial, MeshLambertMaterial, TetrahedronGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Wall } from '../../../world/twists/musicalStatues/walls'
import { currentSettings } from '../../../profile/profile'
import { currentRealm } from '../../../world/progress'
import type { RealmId } from '../../../world/realms'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { tilesOf } from './tiles'

const capacity = 1600
const height = 2.3
const sunk = height + 1.2
const moveBars = 0.25
const postGlow = 0.15

type Clipping = { leaf: string; fleck: string }

const usual: Clipping = { leaf: '#55722c', fleck: '#d8d4e8' }

const clippings: Partial<Record<RealmId, Clipping>> = {
  lanternMarket: { leaf: '#4f7a34', fleck: '#ffb347' },
  silverLawn: { leaf: '#46806c', fleck: '#e8ecff' },
  hedgeMasque: usual,
  endlessTable: { leaf: '#6a7c2c', fleck: '#ffd76a' },
  queensCourt: { leaf: '#625096', fleck: '#ff7ab8' },
}

const shaded = (shape: BufferGeometry, shade: number) => {
  const geometry = shape.index ? shape.toNonIndexed() : shape
  geometry.deleteAttribute('uv')
  const count = geometry.getAttribute('position').count
  return geometry.setAttribute('color', new Float32BufferAttribute(new Float32Array(count * 3).fill(shade), 3))
}

const scattered = (index: number, salt: number) => (((index + 1) * salt) % 1) - 0.5

const foldedLeaf = () => {
  const leaf = new BufferGeometry()
  leaf.setAttribute('position', new Float32BufferAttribute([0, -1, 0.5, 0.75, 0, 0, 0, 1, 0.5, 0, 1, 0.5, -0.75, 0, 0, 0, -1, 0.5], 3))
  leaf.computeVertexNormals()
  return leaf
}

const faceLeaves = [0, 1].flatMap((side) =>
  Array.from({ length: 12 }, (_, index) => {
    const x = -0.375 + (index % 4) * 0.25 + scattered(index + side, 0.618) * 0.14
    const y = 0.17 + Math.floor(index / 4) * 0.27 + scattered(index + 1 - side, 0.414) * 0.14
    return shaded(foldedLeaf().rotateZ(index * 2.4).scale(0.13, 0.15, 0.13).translate(x, y, 0.44).rotateY(side * Math.PI), 0.75 + (index % 3) * 0.35)
  }),
)

const endLeaves = [0, 1].map((side) => shaded(foldedLeaf().rotateZ(1).scale(0.2, 0.2, 0.1).translate(0.1, 0.45, 0.5).rotateY((side + 0.5) * Math.PI), 0.9))

const topClumps = [0.15, 0.09, 0.18, 0.12, 0.16, 0.1].map((tall, index) =>
  shaded(new ConeGeometry(1, 1, 5, 1, true).rotateY(index * 2.1).scale(0.2, tall, 0.3).translate(-0.34 + (index % 3) * 0.34 + scattered(index, 0.618) * 0.1, 0.94 + tall / 2, (index < 3 ? -1 : 1) * 0.2), 1 + (index % 3) * 0.22),
)

const clump = (index: number, [x, y, z]: [number, number, number], [wide, tall, deep]: [number, number, number], shade: number) =>
  shaded(new IcosahedronGeometry(1, 0).rotateY(index * 2.1).scale(wide, tall, deep).translate(x, y, z), shade)

const topiaryGeometry = () => mergeGeometries([[0.27, 0.5, 0.3], [0.64, 0.4, 0.22], [0.92, 0.27, 0.15]].map(([y, wide, tall], index) => clump(index, [0, y, 0], [wide, tall, wide], 0.85 + index * 0.25)))

const leafGeometry = () =>
  mergeGeometries([
    shaded(new BoxGeometry(1, 0.86, 0.88).translate(0, 0.43, 0), 0.55),
    shaded(new BoxGeometry(0.97, 0.08, 0.92).translate(0, 0.9, 0), 1.15),
    ...topClumps,
    ...faceLeaves,
    ...endLeaves,
  ])

const fleckGeometry = () =>
  mergeGeometries(
    [[-0.28, 0.55, 0.52], [0.22, 0.3, -0.52], [0.31, 0.72, 0.52], [-0.15, 0.68, -0.52], [0.05, 1.07, 0.18]].map(([x, y, z]) =>
      shaded(new TetrahedronGeometry(1).scale(0.07, 0.11, 0.08).translate(x, y, z), 1),
    ),
  )

const createRow = () => {
  const leafMaterial = new MeshLambertMaterial({ vertexColors: true, flatShading: true, transparent: true })
  const fleckMaterial = new MeshBasicMaterial({ vertexColors: true, transparent: true })
  const leaves = createInstances(leafGeometry(), leafMaterial, capacity)
  const flecks = createInstances(fleckGeometry(), fleckMaterial, capacity)
  const posts = createInstances(topiaryGeometry(), leafMaterial, capacity)
  const parts = [leaves, flecks, posts]

  return {
    meshes: parts.map(({ mesh }) => mesh),
    place(walls: Wall[], { leaf, fleck }: Clipping) {
      const green = new Color(leaf)
      const postColour = new Color(leaf).lerp(new Color(fleck), postGlow)
      const fleckColour = new Color(fleck)
      parts.forEach((each) => each.begin())
      for (const wall of walls) {
        const isAlongX = wall.halfX > wall.halfZ
        const yaw = isAlongX ? 0 : Math.PI / 2
        tilesOf(wall).forEach(({ x, z, sizeX, sizeZ }, index) => {
          const lump = 1 + ((index % 3) - 1) * 0.05
          const tile = { x, y: -0.3, z, yaw: yaw + (index % 2) * Math.PI, scaleX: isAlongX ? sizeX : sizeZ, scaleY: height * lump, scaleZ: (isAlongX ? sizeZ : sizeX) * lump }
          leaves.add({ ...tile, colour: green })
          flecks.add({ ...tile, colour: fleckColour })
        })
        for (const end of [-1, 1]) {
          const x = wall.x + (isAlongX ? end * (wall.halfX - 0.6) : 0)
          const z = wall.z + (isAlongX ? 0 : end * (wall.halfZ - 0.6))
          const post = { x, y: -0.3, z, scaleX: 1.5, scaleY: height + 1.2, scaleZ: 1.5 }
          posts.add({ ...post, colour: postColour })
        }
      }
      parts.forEach((each) => each.commit())
    },
    show(share: number, isFading: boolean) {
      for (const mesh of this.meshes) {
        mesh.visible = share > 0.01 && mesh.count > 0
        mesh.position.y = isFading ? 0 : (share - 1) * sunk
      }
      leafMaterial.opacity = fleckMaterial.opacity = isFading ? share : 1
    },
  }
}

export const createHedges = () => {
  const rows = [createRow(), createRow()]
  let standing = 0
  let shown: Wall[] | undefined
  let changedAt = -1

  return {
    group: new Group().add(...rows.flatMap((row) => row.meshes)),
    update({ battle, barPosition }: Frame, walls: Wall[]) {
      if (walls !== shown) {
        standing = 1 - standing
        rows[standing].place(walls, clippings[currentRealm(battle).id] ?? usual)
        changedAt = shown ? barPosition : -1
        shown = walls
      }
      const through = changedAt < 0 ? 1 : Math.min(1, Math.max(0, (barPosition - changedAt) / moveBars))
      const isFading = currentSettings().reducedMotion
      rows[standing].show(through, isFading)
      rows[1 - standing].show(1 - through, isFading)
    },
  }
}
