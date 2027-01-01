import { deedOf } from '../profile/deeds'
import { portraitOf } from '../scene/items/itemShowcase'
import { ownedWeapons, weapons, type WeaponId } from '../world/arsenal'
import { noticeOf } from '../world/rescues/notice'
import { slotsWith } from '../world/runAids'
import type { Battle } from '../world/state'
import { elementById } from './elements'
import { fillBar, onChange, toShare, writeText } from './onChange'

const whereToFind = ({ unlocked, loadout, aids }: Battle, weapon: WeaponId) => {
  const isFull = ownedWeapons(loadout).length >= slotsWith(aids)
  if (unlocked.includes(weapon)) return isFull ? 'You have no room for another weapon. Bring it on your next run.' : 'Pick it when you level up, then come back.'
  return `${deedOf(weapon)?.replace(/\.$/, '')} to win it, then bring it on another run.`
}

export const createRescueNotice = () => {
  const notice = elementById('rescue-notice')
  const picture = elementById<HTMLImageElement>('rescue-weapon')
  const showTitle = writeText(elementById('rescue-title'))
  const showText = writeText(elementById('rescue-text'))
  const showShare = fillBar(elementById('rescue-fill'))
  const showPresence = onChange((isPresent: boolean) => (notice.hidden = !isPresent))
  const showMissing = onChange((weapon: WeaponId | null) => {
    notice.classList.toggle('missing', Boolean(weapon))
    picture.hidden = !weapon
    if (!weapon) return
    picture.src = portraitOf(weapon, false)
    notice.style.setProperty('--item-colour', weapons[weapon].colour)
  })

  return {
    show(battle: Battle) {
      const shown = noticeOf(battle)
      showPresence(shown !== null)
      if (!shown) return
      const { task, tally, share, missing } = shown
      showMissing(missing)
      showTitle(missing ? `You need the ${weapons[missing].name}` : task)
      showText(missing ? whereToFind(battle, missing) : tally)
      showShare(toShare(share))
    },
  }
}
