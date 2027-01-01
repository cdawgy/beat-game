import { deedOf, itemsUnlockedBy } from '../../profile/deeds'
import { currentProfile } from '../../profile/profile'
import { hidingLevelOf, isLevelOpen, levelBefore } from '../../profile/roster'
import { portraitOf } from '../../scene/items/itemShowcase'
import { weapons, type WeaponId } from '../../world/arsenal'
import { mostHealth, type Hero } from '../../world/heroes'
import type { Level } from '../../world/levels'
import { create, createPicture } from '../elements'

const pipCount = 10
const usualPacePips = 5
const pacePerPip = 0.05

const createGauge = (name: string, lit: number, words: string) => {
  const pips = create('span', 'm-hero-pips facets', ...Array.from({ length: pipCount }, (_, index) => create('i', index < lit ? 'filled' : '')))
  pips.setAttribute('aria-hidden', 'true')
  return create('div', 'm-hero-gauge', create('dt', '', name), create('dd', '', pips, create('span', 'm-hero-amount', words)))
}

const describePace = (pace: number) => {
  const change = Math.round((pace - 1) * 100)
  if (!change) return 'Usual'
  return `${Math.abs(change)}% ${change > 0 ? 'faster' : 'slower'}`
}

const createWeaponPane = (weapon: Hero['startsWith']) => {
  const pane = create('span', 'm-hero-weapon-pane glazed glass glass-hex', createPicture(portraitOf(weapon, false)))
  pane.style.setProperty('--item-colour', weapons[weapon].colour)
  return pane
}

export const writeHero = ({ name, epithet, description, bonus, health, pace, startsWith }: Hero): Node[] => [
  create('h3', 'm-hero-name', name),
  create('p', 'm-hero-epithet', epithet),
  create('p', 'm-hero-description', description),
  create('div', 'm-hero-weapon', createWeaponPane(startsWith), create('p', '', create('small', '', 'Starts with'), create('strong', '', weapons[startsWith].name))),
  create('dl', 'm-hero-gauges',
    createGauge('Health', Math.round((health / mostHealth) * pipCount), String(health)),
    createGauge('Speed', Math.round(usualPacePips + (pace - 1) / pacePerPip), describePace(pace)),
  ),
  create('p', 'm-hero-bonus', create('strong', '', bonus.name), bonus.effect),
]

const writeWeaponNeeded = (weapon: WeaponId) => {
  const isEarned = itemsUnlockedBy(currentProfile()).includes(weapon)
  const lines = [create('small', '', 'Bring this weapon'), create('strong', '', weapons[weapon].name)]
  if (!isEarned) lines.push(create('span', '', `${deedOf(weapon)?.replace(/\.$/, '')} to win it.`))
  return create('div', 'm-hero-weapon', createWeaponPane(weapon), create('p', '', ...lines))
}

const describeRoad = (level: Level) => {
  const before = levelBefore(level)
  return isLevelOpen(level) || !before ? `Level: ${level.name}` : `Open ${level.name} first. Beat ${before.name} to open it.`
}

export const writeUnknownHero = ({ id }: Hero): Node[] => {
  const level = hidingLevelOf(id)
  const name = create('h3', 'm-hero-name', '???')
  if (!level?.hiddenHero) return [name]
  const { hint, needs } = level.hiddenHero
  return [name, create('p', 'm-hero-hint', hint), ...(needs ? [writeWeaponNeeded(needs)] : []), create('p', 'm-hero-road', describeRoad(level))]
}
