import type { ItemId } from '../world/arsenal'
import type { Point } from '../world/maths'
import type { Battle } from '../world/state'
import { createAnnouncement } from './announcement'
import { createCompass } from './compass'
import { elementById } from './elements'
import { createFallenScreen } from './fallenScreen'
import { createGameDisplay } from './gameDisplay'
import { createLevelUpScreen } from './levelUpScreen'
import { createPackScreen } from './packScreen'
import { createPowerStrip } from './powerStrip'
import { createQuestLog } from './questLog'
import { createRescueNotice } from './rescueNotice'
import { createResultScreen } from './resultScreen'
import { showSeed } from './seedLabels'
import { createTreasureScreen } from './treasureScreen'

export type Choice = ItemId | 'rest' | 'skip'

export const createInterface = () => {
  const gameDisplay = createGameDisplay()
  const levelUpScreen = createLevelUpScreen()
  const treasureScreen = createTreasureScreen()
  const fallenScreen = createFallenScreen()
  const resultScreen = createResultScreen()
  const packScreen = createPackScreen()
  const announcement = createAnnouncement()
  const questLog = createQuestLog()
  const compass = createCompass()
  const powerStrip = createPowerStrip()
  const rescueNotice = createRescueNotice()

  return {
    onAgain: resultScreen.onAgain,
    onLeave: resultScreen.onLeave,
    enterGame() {
      gameDisplay.reveal()
    },
    leaveGame() {
      gameDisplay.conceal()
      resultScreen.close()
    },
    showTimer: gameDisplay.showTimer,
    show(battle: Battle, player: Point) {
      gameDisplay.show(battle, player)
      questLog.show(battle)
      compass.show(battle, player)
      powerStrip.show(battle)
      rescueNotice.show(battle)
    },
    pack: packScreen,
    showSeed,
    unrollQuest: questLog.unroll,
    namePowers: powerStrip.name,
    celebrateQuestStep: questLog.celebrate,
    showBelongings: gameDisplay.showBelongings,
    tintExperience: gameDisplay.tintExperience,
    fadeFromBlack(milliseconds: number) {
      elementById('curtain').animate([{ opacity: 1 }, { opacity: 0 }], { duration: milliseconds, easing: 'ease-in' })
    },
    offerChoices: levelUpScreen.offer,
    offerRising: fallenScreen.offer,
    showEnhancement: treasureScreen.reveal,
    announce: announcement.announce,
    showResult(battle: Battle, unlocked: ItemId[]) {
      announcement.clear()
      resultScreen.open(battle, unlocked)
    },
    closeResult: resultScreen.close,
  }
}
