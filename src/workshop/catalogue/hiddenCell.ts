import { createCaptivePart } from '../../scene/effects/captive/createCaptivePart'
import { createFlashLight } from '../../scene/effects/flashLight'
import type { Captive } from '../../world/captive'
import type { HiddenCell } from '../../world/hiddenCell'
import { everyLevel } from '../../world/levels'
import { realms } from '../../world/realms'
import { blowsToOpen } from '../../world/rescues/casing'
import type { RescueTask } from '../../world/rescues/rescue'
import { rescueOf, type RescueId } from '../../world/rescues/rescueList'
import { blowsPerMask } from '../../world/rescues/stoneMasks'
import { createEvents } from '../../world/state'
import { emptyBattle, exhibitOf, frameOf } from './frames'
import { flatMap } from './landmarks'
import { worldGroupOf } from './props'
import type { Entry, Exhibit } from './types'

const barsWhole = 1
const barsUntilFree = 3.5
const barsPerShow = 8
const beatsPerBar = 4
const tilesAcross = 32
const viewRadiusOf: Partial<Record<RescueId, number>> = { crackedWall: 7, fallingSlab: 7, lostPages: 20, stoneMasks: 20 }

const showWork = (task: RescueTask, share: number) => {
  if (task.kind === 'casing') task.blowsLeft = Math.ceil((1 - share) * blowsToOpen)
  if (task.kind === 'keeper') task.hasKey = share > 0.5
  if (task.kind === 'masks') task.masks.forEach((mask, index) => (mask.blowsLeft = share >= (index + 1) / task.masks.length ? 0 : blowsPerMask))
  if (task.kind === 'pages') {
    task.pages.forEach((page, index) => (page.isFound = share > index / task.pages.length))
    task.carried = share < 1 ? task.pages.filter(({ isFound }) => isFound).length : 0
  }
  if (task.kind === 'stones') {
    task.stones.forEach((stone, index) => Object.assign(stone, { barsHeld: Math.min(1, Math.max(0, share * 2 - index)), isHeld: share > index / 2 }))
    Object.assign(task, { underfoot: share > 0.5 ? 1 : 0, shadowOn: share > 0.5 ? 0 : -1 })
  }
}

const createHiddenCellExhibit = (level: (typeof everyLevel)[number]): Exhibit => {
  const { hero, realm, rescue, needs = null } = level.hiddenHero!
  const { place, begin } = rescueOf({ rescue })
  const isInTheOpen = place === 'openGround'
  const flashLight = createFlashLight()
  const part = createCaptivePart(flashLight)
  const opened = flatMap(realms[realm], { rooms: new Float32Array(tilesAcross ** 2).fill(tilesAcross), corridorEntrance: { x: 0, z: -400 } })
  const cell: HiddenCell = { place, wall: { x: 0, z: isInTheOpen ? 2 : 5 }, facing: { x: 0, z: 1 }, centre: { x: 0, z: -1.5 }, radius: 5, opened }
  const captive: Captive = {
    hero, rescue, needs, cell, task: { kind: 'wait' }, isWallBroken: isInTheOpen, isMet: true, isNear: true,
    isBeside: false, barsBeside: 0, share: 0, shareOnLastBeat: 0, isFree: false, barsFree: 0,
  }
  const battle = emptyBattle({ captive, seed: 'WORKSHOP' })
  captive.task = begin?.({ ...battle, captive: { ...captive, isWallBroken: true } }, cell) ?? captive.task
  let lastBeat = 0

  return exhibitOf([...part.objects, ...flashLight.objects], (tick) => {
    const bar = tick.barPosition % barsPerShow
    const beat = Math.floor(bar * beatsPerBar)
    const events = createEvents()
    if (bar < barsWhole && captive.isFree) part.clear?.()
    const isWallBroken = isInTheOpen || bar >= barsWhole
    const isFree = bar >= barsUntilFree
    if (isWallBroken && !captive.isWallBroken) events.wallBroken = cell.wall
    if (isFree && !captive.isFree) events.heroFreed = hero
    const barsBeside = Math.max(0, Math.min(2, bar - barsUntilFree + 2))
    const share = barsBeside / 2
    if (beat !== lastBeat && barsBeside > 0 && !isFree) events.captiveStirred = Math.floor(barsBeside * beatsPerBar)
    lastBeat = beat
    showWork(captive.task, share)
    Object.assign(captive, { isWallBroken, isFree, barsBeside, share, isBeside: barsBeside > 0 && !isFree, barsFree: Math.max(0, bar - barsUntilFree) })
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
      name: `Hidden hero and rescue (${realm.name})`,
      group: worldGroupOf(realm),
      kind: 'world',
      sourceFile: 'src/scene/effects/captive/createCaptivePart.ts',
      soundIds: ['rescue.wall', 'rescue.chains', 'rescue.fanfare'],
      states: [],
      realm,
      viewRadius: viewRadiusOf[level.hiddenHero.rescue] ?? 9,
      make: () => createHiddenCellExhibit(level),
    }]
  })
