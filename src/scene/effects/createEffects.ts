import { Group } from 'three'
import type { BattleEvents } from '../../world/state'
import type { Frame, ReactiveLayer } from '../frame'
import { createArrows } from './arrows'
import { createArsenal } from './arsenal/createArsenal'
import { createBlastWave } from './blastWave'
import { createBolts } from './bolts'
import { createBossImpacts } from './bossImpacts'
import { createBreakables } from './breakables'
import { createCaptivePart } from './captive/createCaptivePart'
import { createCoins } from './coins'
import { createBossArrivalRing } from './bossArrivalRing'
import type { EffectPart } from './effectPart'
import { createEnemyShots } from './enemyShots'
import { createEventBursts } from './eventBursts'
import { createFlames } from './flames'
import { createFlashLight } from './flashLight'
import { createGems } from './gems'
import { createPlayerGlows } from './playerGlows'
import { createPotions } from './potions'
import { createPowerPickups } from './powerPickups'
import { createPowerRings } from './powerRings'
import { createSpiritAxes } from './spiritAxes'
import { createStrikeWarnings } from './strikeWarnings'
import { createTreasureChests } from './treasureChests'
import { createWakes } from './wakes'

export const createEffects = (): ReactiveLayer => {
  const flashLight = createFlashLight()
  const parts: EffectPart[] = [
    createStrikeWarnings(),
    createWakes(),
    createEnemyShots(),
    createArrows(),
    createFlames(flashLight),
    createBolts(flashLight),
    createPlayerGlows(),
    createSpiritAxes(),
    createArsenal(flashLight),
    createGems(),
    createCoins(),
    createPotions(),
    createTreasureChests(),
    createBreakables(),
    createPowerPickups(),
    createPowerRings(),
    createBlastWave(flashLight),
    createEventBursts(),
    createBossImpacts(flashLight),
    createBossArrivalRing(),
    createCaptivePart(flashLight),
    flashLight,
  ]
  const group = new Group()
  for (const part of parts) group.add(...part.objects)
  let shownBattle: Frame['battle'] | undefined

  const forgetPreviousRun = (battle: Frame['battle']) => {
    if (shownBattle && shownBattle !== battle) parts.forEach((part) => part.clear?.())
    shownBattle = battle
  }

  return {
    group,
    react(events: BattleEvents, frame: Frame) {
      forgetPreviousRun(frame.battle)
      parts.forEach((part) => part.react?.(events, frame))
    },
    update(frame: Frame) {
      forgetPreviousRun(frame.battle)
      parts.forEach((part) => part.update(frame))
    },
  }
}
