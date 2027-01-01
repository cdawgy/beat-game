import { everyHero, firstHero, type Hero, type HeroId } from '../world/heroes'
import { everyLevel, firstLevel, type Level } from '../world/levels'
import { changeProfile, currentProfile, recordOf } from './profile'

export const hidingLevelOf = (id: HeroId): Level | undefined => everyLevel.find(({ hiddenHero }) => hiddenHero?.hero === id)
const address = new URLSearchParams(location.search)
const isEverythingOpen = address.has('unlock')

export const isHeroOpen = (id: HeroId) => isEverythingOpen || !hidingLevelOf(id) || currentProfile().heroesFreed.includes(id)
export const openHeroIds = () => everyHero.filter(({ id }) => isHeroOpen(id)).map(({ id }) => id)

export const chosenHero = (): Hero => everyHero.find(({ id }) => id === currentProfile().chosenHero && isHeroOpen(id)) ?? firstHero
export const chooseHero = (id: HeroId) => changeProfile({ chosenHero: id })

export const freeHero = (id: HeroId) => {
  const { heroesFreed } = currentProfile()
  if (!heroesFreed.includes(id)) changeProfile({ heroesFreed: [...heroesFreed, id] })
}

export const levelBefore = (level: Level): Level | undefined => everyLevel[everyLevel.indexOf(level) - 1]

export const isLevelOpen = (level: Level) => {
  const before = levelBefore(level)
  if (!before || isEverythingOpen || address.get('level') === level.id) return true
  return recordOf(currentProfile(), before.id).wins > 0 || recordOf(currentProfile(), level.id).longestRunSeconds > 0
}

export const chosenLevel = (): Level => everyLevel.find((level) => level.id === currentProfile().chosenLevel && isLevelOpen(level)) ?? firstLevel
export const chooseLevel = ({ id }: Level) => changeProfile({ chosenLevel: id })
