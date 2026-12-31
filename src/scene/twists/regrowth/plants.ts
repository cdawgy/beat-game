import { ConeGeometry, CylinderGeometry, OctahedronGeometry, type BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { tileRadius } from '../../world/tiles'

export const createCover = () => new CylinderGeometry(tileRadius * 0.97, tileRadius * 0.99, 0.06, 6).translate(0, 0.03, 0)

const blade = (x: number, z: number, height: number, lean: number) => new ConeGeometry(0.2, height, 4).translate(0, height / 2, 0).rotateZ(lean).translate(x, 0, z)

export const createTuft = (): BufferGeometry => mergeGeometries([blade(0, 0, 0.85, 0), blade(0.36, 0.16, 0.6, -0.4), blade(-0.32, -0.18, 0.65, 0.4), blade(-0.06, 0.4, 0.5, 0.15)])

const head = (x: number, y: number, z: number) => new OctahedronGeometry(0.24).scale(1, 0.6, 1).translate(x, y, z)

export const createFlowers = (): BufferGeometry => mergeGeometries([head(0.5, 0.42, -0.35), head(-0.45, 0.36, 0.4), head(0.15, 0.55, 0.55)])
