import { createCaptivePart } from '../../scene/effects/captive/createCaptivePart'
import { createFlashLight } from '../../scene/effects/flashLight'
import type { Captive } from '../../world/captive'
import { everyLevel } from '../../world/levels'
import { realms } from '../../world/realms'
import { createEvents } from '../../world/state'
import { emptyBattle, exhibitOf, frameOf } from './frames'
import { flatMap } from './landmarks'
import { worldGroupOf } from './props'
import type { Entry, Exhibit } from './types'

const barsWhole = 1
const barsUntilFree = 3.5
const barsPerShow = 8
const beatsPerBar = 4

const createHiddenCellExhibit = (level: (typeof everyLevel)[number]): Exhibit => {
  const { hero, realm } = level.hiddenHero!
  const flashLight = createFlashLight()
  const part = createCaptivePart(flashLight)
  const cell = { wall: { x: 0, z: 5 }, facing: { x: 0, z: 1 }, centre: { x: 0, z: -1.5 }, radius: 5, opened: flatMap(realms[realm]), isSlab: Boolean(realms[realm].hidesSlab) }
  const captive: Captive = { hero, cell, isWallBroken: false, isBeside: false, barsBeside: 0, isFree: false, barsFree: 0 }
  const battle = emptyBattle({ captive })
  let lastBeat = 0

  return exhibitOf([...part.objects, ...flashLight.objects], (tick) => {
    const bar = tick.barPosition % barsPerShow
    const beat = Math.floor(bar * beatsPerBar)
    const events = createEvents()
    if (bar < barsWhole && captive.isWallBroken) part.clear?.()
    const isWallBroken = bar >= barsWhole
    const isFree = bar >= barsUntilFree
    if (isWallBroken && !captive.isWallBroken) events.wallBroken = cell.wall
    if (isFree && !captive.isFree) events.heroFreed = hero
    const barsBeside = Math.max(0, Math.min(2, bar - barsUntilFree + 2))
    if (beat !== lastBeat && barsBeside > 0 && !isFree) events.captiveStirred = Math.floor(barsBeside * beatsPerBar)
    lastBeat = beat
    Object.assign(captive, { isWallBroken, isFree, barsBeside, isBeside: barsBeside > 0 && !isFree, barsFree: Math.max(0, bar - barsUntilFree) })
    const frame = frameOf(tick, battle, realms[realm])
    part.update(frame)
    part.react?.(events, frame)
    flashLight.update(frame)
  })
}

export const hiddenCellEntries = (): Entry[] =>
  everyLevel.flatMap((level) => {
    if (!level.hiddenHero) return []
    const realm = realms[level.hiddenHero.realm]
    return [{
      id: `hiddenCell.${level.id}`,
      name: `Hidden cell and rescue (${realm.name})`,
      group: worldGroupOf(realm),
      kind: 'world',
      sourceFile: 'src/scene/effects/captive/createCaptivePart.ts',
      soundIds: ['rescue.wall', 'rescue.chains', 'rescue.fanfare'],
      states: [],
      realm,
      viewRadius: 7,
      make: () => createHiddenCellExhibit(level),
    }]
  })
