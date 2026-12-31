import { kindAt, roomAt } from '../mapOf'
import { distanceBetween, type Point } from '../maths'
import { obstaclesNear } from '../obstacleLookup'
import type { RealmMap } from '../realmMap'
import { createRandom } from '../seededRandom'
import type { Battle } from '../state'
import { dialRingRadius, dialRuneCount, lineSpan, type Dial, type Rune } from './state'

const spacing = 9
const arenaRunesAcross = 4
const leastRoom = 2.2
const clearOf = { start: 10, dial: 14, shrine: 5, wall: 7, obstacle: 1.2, corridor: 9, mouth: 14 }
const stepsPerBar = 16

const stepAt = (x: number) => Math.round(((((x % lineSpan) + lineSpan) % lineSpan) / lineSpan) * stepsPerBar) % stepsPerBar

const createRune = (position: Point, dial = -1): Rune => ({ position, step: stepAt(position.x), dial, isGold: false, goldUntil: 0, warning: null, burstAt: -Infinity })

const isOpen = (map: RealmMap, point: Point) =>
  ['ground', 'hill'].includes(kindAt(map, point)) &&
  roomAt(map, point) >= leastRoom &&
  obstaclesNear(map, point).every(({ position, radius }) => distanceBetween(point, position) > radius + clearOf.obstacle)

const isUnwanted = (battle: Battle, map: RealmMap, point: Point) =>
  distanceBetween(point, map.start) < clearOf.start ||
  (Math.abs(point.x - map.corridorEntrance.x) < clearOf.corridor && point.z < map.corridorEntrance.z + clearOf.mouth) ||
  point.z < map.corridorEntrance.z ||
  map.shrines.some((shrine) => distanceBetween(point, shrine) < clearOf.shrine) ||
  map.landmarks.some(({ position, radius }) => distanceBetween(point, position) < (map.realm.quest.kind === 'twist' ? clearOf.dial : radius)) ||
  (!!battle.captive && distanceBetween(point, battle.captive.cell.wall) < clearOf.wall)

export const placeFieldRunes = (battle: Battle, map: RealmMap) => {
  const random = createRandom(`${map.seed}:${map.realmIndex}:runes`)
  const offsetX = random() * spacing
  const offsetZ = random() * spacing
  const reach = Math.ceil(map.radius / spacing)
  const runes: Rune[] = []
  for (let column = -reach; column <= reach; column++) {
    for (let row = -reach; row <= reach; row++) {
      const point = { x: column * spacing + offsetX, z: row * spacing + offsetZ }
      if (Math.hypot(point.x, point.z) < map.radius && isOpen(map, point) && !isUnwanted(battle, map, point)) runes.push(createRune(point))
    }
  }
  return runes
}

export const placeArenaRunes = ({ arena }: RealmMap) =>
  Array.from({ length: arenaRunesAcross ** 2 }, (_, index) => {
    const middle = (arenaRunesAcross - 1) / 2
    const column = (index % arenaRunesAcross) - middle
    const row = Math.floor(index / arenaRunesAcross) - middle
    return createRune({ x: arena.position.x + column * spacing, z: arena.position.z + row * spacing })
  })

export const placeDials = ({ landmarks, realm }: RealmMap): Dial[] =>
  realm.quest.kind !== 'twist'
    ? []
    : landmarks.map(({ position }, dial) => ({
        centre: position,
        runes: Array.from({ length: dialRuneCount }, (_, index) => {
          const angle = (index / dialRuneCount) * Math.PI * 2
          return createRune({ x: position.x + Math.sin(angle) * dialRingRadius, z: position.z - Math.cos(angle) * dialRingRadius }, dial)
        }),
        lastTouched: 0,
        sounded: 0,
        barsAway: 0,
        isDone: false,
      }))
