import { NormalBlending } from 'three'
import type { Point } from '../../world/maths'
import type { BattleEvents } from '../../world/state'
import type { Frame } from '../frame'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { glowing } from './materials'

const ringSeconds = 1.1
const ringReach = 14
const darkness = glowing('#12031f', 1)

export const createBossArrivalRing = (): EffectPart => {
  const discs = createDiscs(1, NormalBlending)
  let centre: Point = { x: 0, z: 0 }
  let age = ringSeconds

  return {
    objects: [discs.mesh],
    react(events: BattleEvents, { battle, player }: Frame) {
      if (!events.bossArrived) return
      centre = { ...(battle.enemies.find((enemy) => enemy.kind === events.bossArrived)?.position ?? player.position) }
      age = 0
    },
    update({ seconds }: Frame) {
      age += seconds
      discs.begin()
      const spent = age / ringSeconds
      if (spent < 1) discs.add({ x: centre.x, z: centre.z, y: 0.22, radius: 1 + ringReach * Math.sqrt(spent), colour: darkness, edgeAlpha: 0.95 * (1 - spent), fillAlpha: 0.55 * (1 - spent), edgeWidth: 0.35 })
      discs.commit()
    },
    clear() {
      age = ringSeconds
    },
  }
}
