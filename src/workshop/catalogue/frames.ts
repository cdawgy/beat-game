import { Color, Group } from 'three'
import type { Frame } from '../../scene/frame'
import { disposeModel } from '../../scene/items/model'
import { firstHero } from '../../world/heroes'
import { firstLevel } from '../../world/levels'
import { noPowers } from '../../world/powers'
import type { Realm } from '../../world/realms'
import type { Battle } from '../../world/state'
import type { Exhibit, Tick } from './types'

export const emptyBattle = (changes: Partial<Battle> = {}) =>
  ({
    levelId: firstLevel.id, hero: firstHero.id, heroesFreed: [], captive: null, twist: null, mood: null, hoverLeft: 0, barsStill: 0, realmIndex: 0, stage: 'travelling', gatesOpened: 0, slainInZone: 0, secondsInZone: 0, enemies: [], strikes: [], enemyShots: [], shockwaves: [], arrows: [], flyers: [], placed: [], echoes: [], attacksMade: {}, souls: 0, hasRisen: false, hasSeenFirstLight: false, unlocked: [], holyGround: [], pickups: [], breakables: [], powersLeft: noPowers(), blast: null, barsMoving: 0, shaveLeft: 0,
    loadout: {}, evolved: [], axeAngle: 0, health: 100, secondsSinceHurt: 10, ...changes,
  }) as Battle

export const frameOf = ({ barPosition, beatPulse, elapsed, seconds }: Tick, battle: Battle, realm: Realm = firstLevel.realms[0]): Frame => ({
  battle,
  player: { position: { x: 0, z: 0 }, velocity: { x: 0, z: 0 }, facing: 0, steering: 0 },
  barPosition,
  beatPulse,
  elapsed,
  seconds,
  intensity: 0.4,
  progress: 0.5,
  style: {} as Frame['style'],
  palette: realm.palette.map((colour) => new Color(colour)) as Frame['palette'],
})

export const exhibitOf = (parts: import('three').Object3D[], update: Exhibit['update'] = () => {}): Exhibit => {
  const object = new Group()
  object.add(...parts)
  return { object, update, dispose: () => disposeModel(object) }
}

export const hitShare = (tick: Tick) => (tick.states.hit ? Math.max(0, 1 - ((tick.barPosition * 4) % 1) * 2) : 0)
