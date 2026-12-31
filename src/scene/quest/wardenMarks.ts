import { Group } from 'three'
import type { Point } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import { groundHeight } from '../terrain/ground'
import { createLightColumn } from './lightColumn'
import type { QuestPiece } from './questPiece'

const mostWardens = 3

export const createWardenMarks = (map: RealmMap): QuestPiece => {
  const columns = Array.from({ length: mostWardens }, () => createLightColumn('#ff9a20', 1.6, 30))

  const lairs = ({ battle }: Frame): Point[] => {
    const wardens = battle.enemies.filter((enemy) => enemy.isWarden).map((enemy) => enemy.position)
    if (wardens.length) return wardens
    return map.landmarks.filter((_, index) => !battle.quest.landmarksDone[index]).map((landmark) => landmark.position)
  }

  return {
    group: new Group().add(...columns.map((column) => column.mesh)),
    update(frame: Frame) {
      const places = lairs(frame)
      columns.forEach((column, index) => {
        const place = places[index]
        if (place) column.mesh.position.set(place.x, groundHeight(place.x, place.z), place.z)
        column.shine(place ? 0.3 + frame.beatPulse * 0.14 : 0)
      })
    },
  }
}
