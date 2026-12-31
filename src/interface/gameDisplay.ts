import { gemTierOf } from '../gemColours'
import { bossHealthShare, experienceNeeded } from '../world/battle'
import { isWeapon, type ItemId } from '../world/arsenal'
import { currentRealm } from '../world/journey'
import type { Point } from '../world/maths'
import { nameOfWarden, wardenNearby } from '../world/quests/wardens'
import type { Battle } from '../world/state'
import { fillBelongings, type HasChanged } from './belongings'
import { elementById, formatTime } from './elements'
import { fillBar, onChange, toShare, writeText } from './onChange'

const describeFoe = (battle: Battle, player: Point) => {
  const bosses = bossHealthShare(battle)
  if (bosses) return { name: currentRealm(battle).bossName, share: bosses.share }
  const warden = wardenNearby(battle, player)
  return warden ? { name: nameOfWarden(warden), share: warden.health / warden.fullHealth } : null
}

const gradesOf = ({ loadout, evolved }: Battle) =>
  new Map((Object.keys(loadout) as ItemId[]).map((id) => [id, `${loadout[id]} ${isWeapon(id) && evolved.includes(id)}`]))

const createChangeWatch = () => {
  let known = new Map<ItemId, string>()
  return (battle: Battle): HasChanged => {
    const before = known
    known = gradesOf(battle)
    const now = known
    return (id) => before.get(id) !== now.get(id)
  }
}

export const createGameDisplay = () => {
  const display = elementById('display')
  const belongings = elementById('belongings')
  const boss = elementById('boss')
  const experienceBar = elementById('experience-fill')

  const showExperience = fillBar(elementById('experience-fill'))
  const showLevel = writeText(elementById('level'))
  const showSlain = writeText(elementById('slain'))
  const showGold = writeText(elementById('gold'))
  const showTime = writeText(elementById('clock'))
  const showBossName = writeText(elementById('boss-name'))
  const showBossHealth = fillBar(elementById('boss-fill'))
  const changesIn = createChangeWatch()
  const showBossPresence = onChange((isPresent: boolean) => (boss.hidden = !isPresent))

  return {
    reveal() {
      display.hidden = false
    },
    conceal() {
      display.hidden = true
    },
    showTimer(isShown: boolean) {
      elementById('clock').hidden = !isShown
    },
    show(battle: Battle, player: Point) {
      showExperience(toShare(battle.experience / experienceNeeded(battle.level)))
      showLevel(String(battle.level))
      showSlain(`${battle.kills} slain`)
      showGold(String(battle.gold))
      showTime(formatTime(battle.secondsSurvived))
      const foe = describeFoe(battle, player)
      showBossPresence(foe !== null)
      if (!foe) return
      showBossName(foe.name)
      showBossHealth(toShare(foe.share))
    },
    tintExperience(value: number) {
      experienceBar.style.setProperty('--gem-colour', gemTierOf(value).colour)
    },
    showBelongings(battle: Battle) {
      fillBelongings(belongings, battle, changesIn(battle))
    },
  }
}
