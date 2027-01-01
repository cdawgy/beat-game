import { Group, Mesh, MeshLambertMaterial } from 'three'
import { blowsToOpen } from '../../../../world/rescues/casing'
import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../../../world/parts'
import { standing } from '../../../quest/questPiece'
import { standAt } from './standingAt'
import type { Prison, PrisonBuilder } from './prison'

const around = (count: number, place: (angle: number, index: number) => Part[]) => Array.from({ length: count }, (_, index) => place((index / count) * Math.PI * 2, index)).flat()

const inPieces = (count: number, rubble: string[], piece: (angle: number, index: number) => Part[]): PrisonBuilder => ({ captive, materials }) => {
  const group = new Group()
  const pieces = Array.from({ length: count }, (_, index) => standAt(buildProp(piece((index / count) * Math.PI * 2, index)), materials, captive, captive.cell.centre))
  group.add(...pieces)
  let shownLeft = blowsToOpen
  let sinceBlow = 1
  return {
    group, rubble,
    update: ({ task }, { seconds, elapsed }) => {
      if (task.kind !== 'casing') return
      sinceBlow = task.blowsLeft < shownLeft ? 0 : sinceBlow + seconds
      shownLeft = task.blowsLeft
      const shake = Math.max(0, 1 - sinceBlow * 4) * 0.09
      pieces.forEach((each, index) => {
        each.visible = index < (task.blowsLeft / blowsToOpen) * count
        each.rotation.z = Math.sin(elapsed * 60 + index) * shake
      })
    },
  }
}

const at = (angle: number, distance: number, height: number): Triple => [Math.sin(angle) * distance, height, Math.cos(angle) * distance]

export const deadRootPrison = inPieces(16, ['#4a3424', '#6b4a30', '#7d5a3a', '#3a281c'], (angle, index) => {
  const isOuter = index % 2 === 0
  const reach = isOuter ? 1.9 : 1.5
  const lean = isOuter ? 0.42 : 0.3
  return [
    tube(isOuter ? '#6b4a30' : '#4a3424', 0.1, 0.3, 3.6, at(angle, reach, 1.7), [-lean * Math.cos(angle), 0, lean * Math.sin(angle)], 5),
    cone('#7d5a3a', 0.14, 0.8, at(angle + 0.25, reach + 0.25, 1.1 + (index % 3) * 0.5), [0.9 * Math.cos(angle), 0, -0.9 * Math.sin(angle)], 4),
    rock('#3a281c', [0.45, 0.3, 0.45], at(angle, reach + 0.55, 0.15)),
  ]
})

export const ironPrison = inPieces(16, ['#5c6470', '#7f8896', '#3d444f', '#a2583a'], (_, index) => {
  const side = Math.floor(index / 4)
  const row = index % 4
  const turn = (side * Math.PI) / 2
  const height = 0.45 + row * 0.85
  const plate: Triple = [Math.sin(turn) * 1.75, height, Math.cos(turn) * 1.75]
  const rivet = (across: number): Triple => [plate[0] + Math.cos(turn) * across + Math.sin(turn) * 0.16, height, plate[2] - Math.sin(turn) * across + Math.cos(turn) * 0.16]
  return [
    box(row % 2 ? '#5c6470' : '#6d7685', [3.3, 0.72, 0.22], plate, [0, turn, 0]),
    ...[-1.35, 1.35].map((across) => glow(gem('#ff8a3a', [0.1, 0.1, 0.06], rivet(across), [0, turn, 0]))),
    ...(row === 3 ? [box('#3d444f', [0.5, 3.6, 0.5], [Math.sin(turn + Math.PI / 4) * 2.45, 1.8, Math.cos(turn + Math.PI / 4) * 2.45])] : []),
  ]
})

const clearPane = (hex: string, opacity: number) => new MeshLambertMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.22, flatShading: true, transparent: true, opacity, depthWrite: false })

const shellOf = (parts: Part[], hex: string, opacity: number) => {
  const mesh = new Mesh(buildProp(parts).solid!, clearPane(hex, opacity))
  mesh.renderOrder = 5
  return mesh
}

export const iceBlockPrison: PrisonBuilder = ({ captive, materials }) => {
  const shell = shellOf([tube('#ffffff', 1.35, 1.9, 3.5, [0, 1.75, 0], undefined, 7), cone('#ffffff', 1.35, 0.9, [0, 3.95, 0], undefined, 7)], '#8fdcff', 0.5)
  const shards = standAt(buildProp(around(9, (angle, index) => [cone(index % 2 ? '#c8f1ff' : '#8fcff0', 0.42, 1 + (index % 3) * 0.5, at(angle, 2, 0.45), [0.35 * Math.cos(angle), 0, -0.35 * Math.sin(angle)], 5)])), materials, captive, captive.cell.centre)
  const block = standAt(buildProp([]), materials, captive, captive.cell.centre)
  block.add(shell)
  return {
    group: new Group().add(block, shards),
    rubble: ['#c8f1ff', '#8fcff0', '#eafaff', '#5fb0dc'],
    skin: (share) => 0.7 + share * 0.5,
    update: ({ share }) => {
      const left = 1 - share * 0.55
      block.visible = shards.visible = share < 1
      block.scale.set(left, 1 - share * 0.35, left)
      shards.scale.setScalar(left)
    },
  }
}

export const divingBellPrison: PrisonBuilder = ({ captive, materials, floor }) => {
  const bell = standAt(buildProp([
    hoop('#b9822f', 1.75, 0.16, Math.PI * 2, [0, 0.3, 0], [Math.PI / 2, 0, 0]),
    hoop('#b9822f', 1.6, 0.12, Math.PI * 2, [0, 2.1, 0], [Math.PI / 2, 0, 0]),
    ...around(8, (angle) => [box('#8f6122', [0.16, 2.7, 0.16], at(angle, 1.68, 1.55), [0, angle, 0])]),
    cone('#c99340', 1.75, 1.2, [0, 3.45, 0], undefined, 8),
    tube('#8f6122', 0.3, 0.4, 0.5, [0, 4.15, 0], undefined, 6),
    hoop('#5c6470', 0.42, 0.09, Math.PI * 2, [0, 4.75, 0]),
    ...around(8, (angle) => [glow(gem('#ffd98a', [0.09, 0.09, 0.09], at(angle, 1.78, 2.1)))]),
  ]), materials, captive, captive.cell.centre)
  const resting = bell.position.y
  return {
    group: new Group().add(bell),
    update: ({ share, isFree, barsFree }, { elapsed }) => {
      const risen = isFree ? 1.4 + barsFree * 5 : share * 1.4
      bell.position.y = resting + risen
      bell.rotation.z = Math.sin(elapsed * 1.7) * 0.05 * Math.min(1, share * 3)
      bell.visible = bell.position.y < floor + 16
    },
  }
}

export const coffinPrison: PrisonBuilder = ({ captive, materials }) => {
  const shape: [number, number, number][] = [[0.95, 0.5, 0], [1.35, 1.9, 0], [1, 3.35, 0]]
  const shell = standAt(buildProp([
    box('#3a1220', [2.9, 3.9, 0.3], [0, 1.95, -0.85]),
    ...[-1, 1].flatMap((side) => shape.map(([across, height]) => box('#54182c', [0.3, 1.5, 1.6], [side * across, height, -0.1], [0, 0, height < 1 ? -side * 0.3 : height > 3 ? side * 0.28 : 0]))),
    box('#6e2238', [1.9, 0.3, 1.8], [0, 4, -0.1]),
    box('#2a0c16', [2.2, 0.3, 1.9], [0, 0.12, -0.1]),
    glow(gem('#ff3a5c', [0.3, 0.42, 0.14], [0, 4.45, 0.2])),
  ]), materials, captive, captive.cell.centre)
  const lid = shellOf([box('#ffffff', [2.5, 3.6, 0.14], [0, 1.95, 0.72])], '#c0203c', 0.55)
  shell.add(lid)
  return {
    group: new Group().add(shell),
    update: ({ share, isFree, barsFree }, { beatPulse }) => {
      const material = lid.material as MeshLambertMaterial
      material.opacity = isFree ? Math.max(0, 0.5 - barsFree * 2) : 0.62 - share * 0.35
      material.emissiveIntensity = 0.2 + share * 0.9 + beatPulse * 0.25
      lid.visible = material.opacity > 0.01
    },
  }
}

const cageBars = () => around(10, (angle) => [tube('#8a7440', 0.07, 0.07, 3.6, at(angle, 1.9, 1.9), undefined, 5)])

const cageProp = () =>
  buildProp([
    hoop('#b0934e', 1.9, 0.12, Math.PI * 2, [0, 0.25, 0], [Math.PI / 2, 0, 0]),
    hoop('#b0934e', 1.9, 0.12, Math.PI * 2, [0, 3.7, 0], [Math.PI / 2, 0, 0]),
    ...cageBars(),
    cone('#6e5a30', 2.05, 0.9, [0, 4.2, 0], undefined, 10),
    box('#d9b85c', [0.7, 0.8, 0.3], [0, 1.7, 2]),
    glow(box('#2a1c0a', [0.14, 0.3, 0.05], [0, 1.66, 2.17])),
  ])

const keyProp = () =>
  buildProp([
    glow(hoop('#ffd24a', 0.3, 0.09, Math.PI * 2, [0, 0.55, 0])),
    glow(box('#ffd24a', [0.13, 1, 0.13], [0, -0.15, 0])),
    glow(box('#ffd24a', [0.34, 0.13, 0.13], [0.2, -0.55, 0])),
    glow(box('#ffd24a', [0.26, 0.13, 0.13], [0.17, -0.3, 0])),
  ])

const openingCage = ({ captive, materials }: Parameters<PrisonBuilder>[0]) => {
  const cage = standAt(cageProp(), materials, captive, captive.cell.centre)
  const resting = cage.position.y
  return {
    cage,
    lift: ({ isFree, barsFree }: { isFree: boolean; barsFree: number }) => {
      cage.position.y = resting + (isFree ? barsFree * barsFree * 7 : 0)
      cage.visible = barsFree < 1.6
    },
  }
}

export const guardedCagePrison: PrisonBuilder = (place): Prison => {
  const { cage, lift } = openingCage(place)
  const key = standing(keyProp(), place.materials)
  return {
    group: new Group().add(cage, key),
    update: (captive, { player, elapsed, beatPulse }) => {
      lift(captive)
      const { task } = captive
      key.visible = task.kind === 'keeper' && task.hasKey && !captive.isFree
      key.position.set(player.position.x, place.floor + 4.4 + beatPulse * 0.25, player.position.z)
      key.rotation.y = elapsed * 2
    },
  }
}

const jackBoxProp = (hex: string, lid: string) =>
  buildProp([
    box(hex, [1.7, 1.5, 1.7], [0, 0.75, 0]),
    box(lid, [1.95, 0.35, 1.95], [0, 1.65, 0]),
    ...[-0.75, 0.75].flatMap((x) => [-0.75, 0.75].map((z) => box('#f0c75a', [0.25, 1.55, 0.25], [x, 0.77, z]))),
    glow(gem('#ffe9a8', [0.35, 0.45, 0.12], [0, 0.8, 0.88])),
    cone(lid, 0.3, 0.7, [0, 2.1, 0], undefined, 5),
  ])

const boxColours: [string, string][] = [['#b8344a', '#f0c75a'], ['#3460b8', '#e8e2ff'], ['#3a9a5c', '#ffb35c']]
const hopHeight = 1.1

export const jackBoxPrison: PrisonBuilder = (place): Prison => {
  const { captive, materials } = place
  const { cage, lift } = openingCage(place)
  const { task } = captive
  const boxes = task.kind !== 'boxes' ? [] : task.boxes.map(({ position }, index) => standAt(jackBoxProp(...boxColours[index]), materials, captive, position))
  const resting = boxes.map(({ position }) => position.y)
  return {
    group: new Group().add(cage, ...boxes),
    update: (now, { barPosition, elapsed }) => {
      lift(now)
      if (now.task.kind !== 'boxes') return
      const { rightBox, boxes: state } = now.task
      const beat = Math.floor(barPosition * 4)
      const hop = Math.sin(Math.min(1, ((barPosition * 4) % 1) * 1.7) * Math.PI)
      boxes.forEach((each, index) => {
        const isHopping = !now.isFree && (index === rightBox || (beat + index) % 2 === 0)
        each.visible = !(now.isFree && index === rightBox)
        each.position.y = resting[index] + (isHopping ? hop * hopHeight : 0)
        each.rotation.z = Math.sin(elapsed * 45) * 0.06 * Math.min(1, state[index].barsBeside)
      })
    },
  }
}

const pageProp = () =>
  buildProp([
    glow(box('#fff0c4', [1, 1.3, 0.06], [0, 0, 0], [0.25, 0, 0.1])),
    ...[0.3, 0, -0.3].map((line) => box('#6a4a2a', [0.7, 0.07, 0.1], [0, line, 0], [0.25, 0, 0.1])),
  ])

const bookProp = () =>
  buildProp([
    tube('#5a4028', 0.18, 0.4, 1.5, [0, 0.75, 0], undefined, 5),
    box('#7a5636', [1.5, 0.16, 1.1], [0, 1.55, 0], [0.35, 0, 0]),
    ...[-0.36, 0.36].map((side) => box('#e8d8a8', [0.68, 0.1, 0.9], [side, 1.72, 0], [0.35, 0, -side * 0.3])),
  ])

const pageHeight = 1.5

export const lostPagePrison: PrisonBuilder = ({ captive, materials, floor }): Prison => {
  const { task, cell } = captive
  const book = standAt(bookProp(), materials, captive, { x: cell.centre.x - 1.7, z: cell.centre.z + 1.5 })
  const pages = task.kind !== 'pages' ? [] : task.pages.map(({ position }) => standAt(pageProp(), materials, captive, position, pageHeight))
  const lying = pages.map(({ position }) => position.clone())
  return {
    group: new Group().add(book, ...pages),
    update: ({ task: now }, { player, elapsed, beatPulse }) => {
      if (now.kind !== 'pages') return
      let inHand = 0
      pages.forEach((page, index) => {
        if (!now.pages[index].isFound) {
          page.position.y = lying[index].y + Math.sin(elapsed * 2 + index) * 0.15 + beatPulse * 0.25
          page.rotation.y = elapsed * 1.2
          return
        }
        page.visible = inHand < now.carried
        const angle = elapsed * 1.8 + inHand * 2.1
        page.position.set(player.position.x + Math.sin(angle) * 1.7, floor + 2.2, player.position.z + Math.cos(angle) * 1.7)
        inHand += 1
      })
    },
  }
}
