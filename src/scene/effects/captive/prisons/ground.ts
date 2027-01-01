import { Group, MeshBasicMaterial } from 'three'
import { box, buildProp, gem, glow, hoop, rock, tube } from '../../../world/parts'
import { createGroundRing } from '../../../quest/groundRing'
import { blowsPerMask } from '../../../../world/rescues/stoneMasks'
import { stoneReach } from '../../../../world/rescues/twinStones'
import { beatOf, standAt } from './standingAt'
import type { PrisonBuilder } from './prison'

const maskProp = () =>
  buildProp([
    box('#5d5348', [2.2, 0.5, 1.6], [0, 0.25, 0]),
    box('#8b7d6b', [1.9, 2.3, 0.8], [0, 1.6, 0]),
    box('#a89a84', [2.3, 0.45, 1], [0, 2.6, 0.05]),
    box('#9c8d77', [0.35, 0.9, 0.5], [0, 1.6, 0.5]),
    ...[-0.95, 0.95].map((side) => gem('#7a6c5b', [0.35, 0.8, 0.3], [side, 2.9, 0], [0, 0, -side * 0.4])),
    ...[-0.5, 0.5].map((side) => glow(box('#ffb03a', [0.48, 0.16, 0.06], [side, 1.95, 0.43]))),
    glow(box('#ff7a2a', [0.9, 0.14, 0.06], [0, 0.95, 0.43])),
  ])

const threadProp = () => buildProp([glow(box('#c9762a', [0.07, 0.07, 1], [0, 0, 0.5]))])

export const stoneMaskPrison: PrisonBuilder = ({ captive, materials, floor }) => {
  const group = new Group()
  const { task, cell } = captive
  const pieces = task.kind !== 'masks' ? [] : task.masks.map(({ position }) => {
    const mask = standAt(maskProp(), materials, captive, position)
    mask.scale.setScalar(1.25)
    const thread = standAt(threadProp(), materials, captive, position, 1.9)
    thread.lookAt(cell.centre.x, floor + 1.5, cell.centre.z)
    thread.scale.z = Math.hypot(position.x - cell.centre.x, position.z - cell.centre.z)
    group.add(mask, thread)
    return { mask, thread }
  })
  return {
    group,
    skin: (share) => 0.4 + share * 0.5,
    update: ({ task: now }, { elapsed }) => {
      if (now.kind !== 'masks') return
      pieces.forEach(({ mask, thread }, index) => {
        const { blowsLeft } = now.masks[index]
        mask.visible = thread.visible = blowsLeft > 0
        const harm = 1 - blowsLeft / blowsPerMask
        mask.rotation.z = Math.sin(elapsed * 40) * 0.04 * harm + harm * 0.12
      })
    },
  }
}

const standProp = (hex: string) =>
  buildProp([
    tube('#39425a', 1.9, 2.1, 0.35, [0, 0.17, 0]),
    tube('#59678c', 1.5, 1.7, 0.16, [0, 0.42, 0]),
    glow(hoop(hex, 1.15, 0.07, Math.PI * 2, [0, 0.54, 0], [Math.PI / 2, 0, 0])),
  ])

const shadowProp = () =>
  buildProp([
    gem('#2b1a5c', [0.55, 1.3, 0.4], [0, 1.75, 0]),
    rock('#3a2478', [0.36, 0.4, 0.36], [0, 3.1, 0]),
    ...[-0.14, 0.14].map((side) => glow(box('#b79bff', [0.13, 0.07, 0.05], [side, 3.13, 0.34]))),
  ])

export const twinStonePrison: PrisonBuilder = ({ captive, materials }) => {
  const group = new Group()
  const { task } = captive
  const shadow = standAt(shadowProp(), materials, captive, captive.cell.centre)
  const stones = task.kind !== 'stones' ? [] : task.stones.map(({ position }, index) => {
    const ring = createGroundRing(index ? '#b79bff' : '#dfe9ff', position.x, position.z, stoneReach + 0.9)
    group.add(standAt(standProp(index ? '#9a7bff' : '#dfe9ff'), materials, captive, position), ring.mesh)
    return ring
  })
  group.add(shadow)
  return {
    group,
    update: ({ task: now }, { beatPulse, elapsed }) => {
      if (now.kind !== 'stones') return
      stones.forEach(({ uniforms }, index) => {
        uniforms.filled.value = now.stones[index].barsHeld
        uniforms.brightness.value = 0.6 + beatPulse * 0.3 + (now.stones[index].isHeld ? 0.5 : 0)
      })
      shadow.visible = now.shadowOn >= 0 && now.shadowOn !== now.underfoot
      if (!shadow.visible) return
      const { position } = now.stones[now.shadowOn]
      shadow.position.x = position.x
      shadow.position.z = position.z
      shadow.rotation.y = Math.sin(elapsed) * 0.4
      shadow.scale.y = 1 + beatPulse * 0.05
    },
  }
}

const dancers = 12

const floorTile = (hex: string) => buildProp([glow(box(hex, [1.5, 0.08, 1.1], [0, 0.14, 0]))])

export const dancePrison: PrisonBuilder = ({ captive, materials }) => {
  const group = new Group()
  const { cell } = captive
  const lit = new MeshBasicMaterial({ vertexColors: true })
  const tiles = Array.from({ length: dancers }, (_, index) => {
    const angle = (index / dancers) * Math.PI * 2
    const at = { x: cell.centre.x + Math.sin(angle) * 4.7, z: cell.centre.z + Math.cos(angle) * 4.7 }
    const tile = standAt(floorTile(['#ff9a5c', '#ff5c9a', '#ffd76a'][index % 3]), { ...materials, glow: lit }, captive, at)
    tile.rotation.y = angle
    group.add(tile)
    return tile
  })
  return {
    group,
    turnsPerBar: 0.5,
    update: ({ share }, { barPosition, beatPulse }) => {
      lit.color.setScalar(0.35 + share * 0.45 + beatPulse * 0.25)
      const beat = beatOf(barPosition)
      tiles.forEach((tile, index) => tile.scale.setScalar((index + beat) % 3 === 0 ? 1.15 : 0.7))
    },
  }
}

export const coldFirePrison: PrisonBuilder = ({ captive, materials }) => {
  const group = new Group()
  const { cell } = captive
  const coldFire = () => buildProp([
    ...[0, 1, 2, 3, 4].map((stone) => rock('#3b3a4c', [0.32, 0.26, 0.3], [Math.sin(stone * 1.257) * 0.75, 0.2, Math.cos(stone * 1.257) * 0.75], [0, stone, 0])),
    box('#2a2230', [1, 0.2, 0.22], [0, 0.3, 0], [0, 0.6, 0]),
    box('#342a38', [1, 0.2, 0.22], [0, 0.42, 0], [0, 2.1, 0]),
    glow(gem('#7a4a1c', [0.14, 0.2, 0.14], [0, 0.55, 0])),
  ])
  ;[0.9, 2.3, 4, 5.4].forEach((angle) => group.add(standAt(coldFire(), materials, captive, { x: cell.centre.x + Math.sin(angle) * 4.4, z: cell.centre.z + Math.cos(angle) * 4.4 })))
  return { group, slump: 1 }
}
