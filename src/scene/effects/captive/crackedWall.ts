import { Group, MeshBasicMaterial, MeshLambertMaterial } from 'three'
import type { HiddenCell } from '../../../world/hiddenCell'
import { heightAt } from '../../../world/mapOf'
import { standing } from '../../quest/questPiece'
import { box, buildProp, glow, type Part, type Triple } from '../../world/parts'

const crackColour = '#2fa8a2'
const faceDepth = 0.72
const crackPath: [number, number][][] = [
  [[-0.1, 2.05], [0.12, 1.66], [-0.16, 1.28], [0.1, 0.9], [-0.06, 0.52], [0.16, 0.12]],
  [[0.12, 1.66], [0.5, 1.5], [0.72, 1.16], [1.12, 1.06]],
  [[-0.16, 1.28], [-0.56, 1.12], [-0.7, 0.72], [-1.12, 0.5]],
  [[0.1, 0.9], [0.46, 0.66], [0.54, 0.3]],
  [[-0.56, 1.12], [-0.84, 1.5], [-1.2, 1.62]],
]

const crackBetween = ([fromX, fromY]: [number, number], [toX, toY]: [number, number], width: number): Part => {
  const length = Math.hypot(toX - fromX, toY - fromY)
  const middle: Triple = [(fromX + toX) / 2, (fromY + toY) / 2, faceDepth]
  return glow(box(crackColour, [width, length + width * 0.6, 0.05], middle, [0, 0, -Math.atan2(toX - fromX, toY - fromY)]))
}

const wall = () =>
  buildProp([
    ...[-1.3, 1.3].map((side) => box('#647a74', [2.6, 2.2, 1.3], [side, 1.1, 0])),
    box('#90a89e', [5.5, 0.35, 1.6], [0, 2.35, 0]),
    ...[-2.1, 2.1].map((side) => box('#7c948b', [0.5, 2.2, 1.5], [side, 1.1, 0])),
    ...crackPath.flatMap((path, branch) => path.slice(1).map((point, index) => crackBetween(path[index], point, branch ? 0.055 : 0.085))),
  ])

export const createCrackedWall = ({ wall: place, facing, opened }: HiddenCell) => {
  const glimmer = new MeshBasicMaterial({ vertexColors: true })
  const group = new Group().add(standing(wall(), { solid: new MeshLambertMaterial({ vertexColors: true, flatShading: true }), glow: glimmer }))
  group.position.set(place.x - facing.x * 0.3, heightAt(opened, place), place.z - facing.z * 0.3)
  group.rotation.y = Math.atan2(facing.x, facing.z)
  group.scale.setScalar(1.12)
  return {
    group,
    glimmer: (beatPulse: number) => glimmer.color.setScalar(0.5 + beatPulse * 0.4),
  }
}
