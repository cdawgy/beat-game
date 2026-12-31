import { Color, Group } from 'three'
import { currentSettings } from '../../../profile/profile'
import { sealedMapOf } from '../../../world/mapOf'
import { distanceBetween, type Point } from '../../../world/maths'
import { currentRealm } from '../../../world/progress'
import type { BattleEvents } from '../../../world/state'
import { floodsAtHalf } from '../../../world/twists/regrowth/fight'
import { centreOfPatch, colours } from '../../../world/twists/regrowth/sheet'
import { regrowthOf } from '../../../world/twists/regrowth/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { colourOfGreen, type GreenColours } from './colours'
import { createSheetCover, healing, healingSteps } from './cover'
import { createCrackle } from './crackle'
import { createLeaves } from './leaves'
import { createStones } from './stones'

const greeningSpeed = 45

export const createRegrowth = (): ReactiveLayer => {
  const group = new Group()
  const crackle = createCrackle()
  const leaves = createLeaves()
  group.add(crackle.mesh, leaves.mesh)
  let cover: ReturnType<typeof createSheetCover> | null = null
  let stones: ReturnType<typeof createStones> | null = null
  let fallen: { at: Point; reach: number } | null = null
  let green: GreenColours | null = null
  const greenFrom = [new Color(), new Color()]

  const greenOf = (palette: Frame['palette']) => {
    if (green && greenFrom[0].equals(palette[1]) && greenFrom[1].equals(palette[2])) return green
    greenFrom[0].copy(palette[1])
    greenFrom[1].copy(palette[2])
    return (green = colourOfGreen(palette))
  }

  return {
    group,
    react({ twist, bossFell, bossArrived }: BattleEvents) {
      for (const { kind, position, value } of twist) {
        if (kind === 'seeded' && position) leaves.burst(position, value ?? 5)
      if (kind === 'leaf' && position && value !== undefined) leaves.fly(position, centreOfPatch(value))
        if (kind === 'bloomed' && position) for (let ring = 1; ring <= 3; ring++) leaves.burst(position, ring * 6)
      }
      if (bossArrived) fallen = null
      if (bossFell) fallen = { at: { ...bossFell }, reach: 0 }
    },
    update({ battle, palette, beatPulse, seconds }: Frame) {
      if (!battle.twist) return
      const state = regrowthOf(battle)
      const colourSet = greenOf(palette)
      const isCalm = currentSettings().reducedMotion
      if (!cover || !stones) {
        cover = createSheetCover(sealedMapOf(battle))
        stones = createStones(state.fields)
        group.add(cover.group, stones.group)
      }
      if (fallen) fallen.reach = isCalm ? Infinity : fallen.reach + seconds * greeningSpeed
      const spreading = fallen && floodsAtHalf[currentRealm(battle).boss] && battle.stage === 'bossDefeated' ? fallen : null
      cover.update(
        (patch) => {
          if (spreading && state.countable[patch] && distanceBetween(centreOfPatch(patch), spreading.at) < spreading.reach) return colours.bloomed
          const heal = state.patches[patch] === colours.ash ? state.heal[patch] : 0
          return heal > 0 ? healing + Math.min(healingSteps - 1, Math.floor(heal * healingSteps)) : state.patches[patch]
        },
        colourSet, seconds, isCalm,
      )
      stones.update(state.patches, palette)
      crackle.update(state.marked, state.patches, state.floodBar !== null, isCalm ? 0 : beatPulse)
      leaves.update(seconds, colourSet.flower, isCalm)
    },
  }
}
