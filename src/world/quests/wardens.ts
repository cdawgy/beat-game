import { createEnemy } from '../creatures'
import { distanceBetween, type Point } from '../maths'
import type { Landmark } from '../realmMap'
import type { Battle, CallerRole, Enemy } from '../state'
import { finishStep, type QuestMoment } from './questStep'

const wardens: { kind: CallerRole; name: string }[] = [
  { kind: 'shooter', name: 'Varga the Hollow Eye' },
  { kind: 'charger', name: 'Morrow the Swift' },
  { kind: 'crusher', name: 'Grimholt the Buried' },
]
const noticingDistance = 32

export const nameOfWarden = ({ kind, title }: Enemy) => title ?? wardens.find((warden) => warden.kind === kind)!.name

export const livingWardens = (battle: Battle) => battle.enemies.filter(({ isWarden }) => isWarden)

export const wardenNearby = (battle: Battle, player: Point) =>
  livingWardens(battle)
    .filter(({ position }) => distanceBetween(position, player) < noticingDistance)
    .sort((a, b) => distanceBetween(a.position, player) - distanceBetween(b.position, player))[0]

export const summonWardens = (landmarks: Landmark[], health: number): Enemy[] =>
  landmarks.map(({ position }, index) => ({ ...createEnemy(wardens[index].kind, position, 0), isWarden: true, home: { ...position }, health, fullHealth: health }))

export const huntTheWardens = (moment: QuestMoment) => {
  const { battle, map } = moment
  const { quest } = battle
  const living = livingWardens(battle)
  map.landmarks.forEach(({ position }, index) => {
    const isAlive = living.some(({ home }) => home && distanceBetween(home, position) < 1)
    if (!quest.landmarksDone[index] && !isAlive) finishStep(moment, index)
  })
  if (!quest.isComplete) quest.progressInStep = Math.max(0, ...living.map(({ health, fullHealth }) => 1 - health / fullHealth))
}
