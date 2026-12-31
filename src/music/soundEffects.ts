import { createCuePlayer } from './cuePlayer'
import { createFanfares } from './fanfares'
import { createGemTwinkles } from './gemTwinkles'
import { createGroundSounds } from './groundSounds'
import { createHeroSounds } from './heroSounds'
import { createImpacts } from './impacts'
import { createPowerSounds } from './powerSounds'
import { createQuestSounds } from './questSounds'
import { createRescueSounds } from './rescueSounds'
import { createSmashSounds } from './smashSounds'
import { createSoundStage, type Surroundings } from './soundStage'

export const createSoundEffects = (surroundings: Surroundings) => {
  const stage = createSoundStage(surroundings)
  const cues = createCuePlayer(stage, surroundings.mixer, surroundings.barPosition)
  const { releaseImpacts, ...impacts } = createImpacts(stage, surroundings.mixer)
  const { performRescue, ...rescue } = createRescueSounds(stage, surroundings.mixer)
  return {
    playCue: cues.playCue,
    advance() {
      cues.performDueCues()
      releaseImpacts()
      performRescue()
    },
    setOpenness: cues.setOpenness,
    ...impacts,
    ...createGemTwinkles(stage),
    ...createFanfares(stage),
    ...createQuestSounds(stage),
    ...createHeroSounds(stage),
    ...createSmashSounds(stage),
    ...createPowerSounds(stage),
    ...createGroundSounds(stage),
    ...rescue,
  }
}
