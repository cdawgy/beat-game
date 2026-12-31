import { deedOf, itemsUnlockedBy } from '../../profile/deeds'
import { currentProfile, recordOf } from '../../profile/profile'
import { isLevelOpen, levelBefore } from '../../profile/roster'
import { portraitOf } from '../../scene/items/itemShowcase'
import { appearanceOf, type ItemId } from '../../world/arsenal'
import type { Level } from '../../world/levels'
import type { Realm } from '../../world/realms'
import { create, createPicture } from '../elements'
import { formatTime } from '../mainScreen'

const describeRecord = (level: Level) => {
  const { id, realms } = level
  if (!isLevelOpen(level)) return `Closed. Beat ${levelBefore(level)!.name} to open it.`
  const { wins, furthestRealm, longestRunSeconds, fastestWinSeconds } = recordOf(currentProfile(), id)
  if (!longestRunSeconds) return 'Not walked yet.'
  if (wins && fastestWinSeconds !== null) return `Won ${wins === 1 ? 'once' : `${wins} times`}. Fastest ${formatTime(fastestWinSeconds)}.`
  return `Best run: ${realms[furthestRealm].name}, ${formatTime(longestRunSeconds)}.`
}

const createStop = ({ name, palette }: Realm) => {
  const stop = create('li', '', create('i', ''), create('span', '', name))
  palette.forEach((colour, index) => stop.style.setProperty(`--realm-${index + 1}`, colour))
  return stop
}

const createPrize = (id: ItemId) => {
  const isEarned = itemsUnlockedBy(currentProfile()).includes(id)
  const { name, colour } = appearanceOf(id)
  const pane = create('span', 'm-level-prize-pane glazed glass glass-hex', createPicture(portraitOf(id, false), isEarned ? '' : 'm-silhouette'))
  const prize = create('li', isEarned ? 'earned' : '', pane, create('p', '', create('strong', '', name), create('span', '', deedOf(id) ?? ''), create('small', 'm-spoken', isEarned ? 'Earned.' : 'Not earned.')))
  prize.style.setProperty('--item-colour', colour)
  return prize
}

const createPrizes = ({ prizes }: Level) => {
  const list = create('ul', 'm-level-prizes', createPrize(prizes.weapon), createPrize(prizes.relic))
  list.setAttribute('aria-label', 'What you can earn here')
  return list
}

export const fillLevelCard = (level: Level): Node[] => {
  const { name, description, realms } = level
  const road = create('ol', 'm-level-road', ...realms.map(createStop))
  road.setAttribute('aria-label', 'Realms in order')
  return [create('h3', '', name), create('p', 'm-level-description', description), road, createPrizes(level), create('p', 'm-level-record', describeRecord(level))]
}
