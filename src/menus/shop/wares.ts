import { mostResurrections } from '../../profile/prices'
import { biggerPack, buyResurrection, buyUpgrade, highestLevelOf, levelOf, nextPrice, priceOfResurrection, resurrectionsHeld, type ShopEntry } from '../../profile/shop'
import { currentProfile } from '../../profile/profile'
import { create, createButton, createRune } from '../elements'
import { createWareIcon, type WareIcon } from './boostIcons'

const sparkCount = 14

type Ware = {
  icon: WareIcon
  name: string
  description: string
  atFirst: string
  whenFull: string
  highestLevel: number
  describeLevel: (level: number) => string
  level: () => number
  price: () => number | null
  buy: () => boolean
}

export const wareOfUpgrade = (entry: ShopEntry): Ware => ({
  ...entry, icon: entry.id, whenFull: entry === biggerPack ? 'Largest' : 'Mastered', highestLevel: highestLevelOf(entry), level: () => levelOf(entry.id), price: () => nextPrice(entry), buy: () => buyUpgrade(entry),
})

export const resurrection: Ware = {
  icon: 'resurrection', name: 'Resurrection', description: 'Rise once when you fall. Used up when you do.',
  atFirst: 'None held', whenFull: 'All held', highestLevel: mostResurrections, describeLevel: (held) => `${held} held`,
  level: resurrectionsHeld, price: priceOfResurrection, buy: buyResurrection,
}

const createSpark = (_: unknown, index: number) => {
  const spark = create('i', 'm-spark')
  spark.style.setProperty('--angle', `${(index / sparkCount) * 360}deg`)
  return spark
}

const restart = (element: HTMLElement, className: string) => {
  element.classList.remove(className)
  void element.offsetWidth
  element.classList.add(className)
}

export const createWare = (ware: Ware, onBought: () => void) => {
  const icon = createWareIcon(ware.icon)
  const burst = create('span', 'm-burst', ...Array.from({ length: sparkCount }, createSpark))
  burst.setAttribute('aria-hidden', 'true')
  const pips = create('span', 'm-pips facets')
  const effect = create('p', 'm-effect')
  const price = create('span', 'm-price')
  const buy = createButton('m-buy m-button', () => {
    if (!ware.buy()) return restart(buy, 'm-refused')
    restart(element, 'm-bought')
    pips.children[ware.level() - 1]?.classList.add('m-new')
    onBought()
  }, price)
  const element = create('article', 'm-ware',
    create('span', 'm-altar', icon, burst),
    create('div', 'm-ware-text', create('h3', '', ware.name), create('p', '', ware.description), pips, effect),
    buy,
  )
  element.addEventListener('animationend', (event) => {
    if (event.target === element) element.classList.remove('m-bought')
  })

  const refresh = () => {
    const level = ware.level()
    const cost = ware.price()
    const missing = cost === null ? 0 : cost - currentProfile().gold
    pips.replaceChildren(...Array.from({ length: ware.highestLevel }, (_, index) => create('i', index < level ? 'filled' : '')))
    pips.setAttribute('role', 'img')
    pips.setAttribute('aria-label', `Level ${level} of ${ware.highestLevel}`)
    effect.replaceChildren(
      create('strong', '', level ? `${ware.describeLevel(level)} now` : ware.atFirst),
      ...(cost === null ? [] : [create('span', '', `${ware.describeLevel(level + 1)} next`)]),
    )
    buy.setAttribute('aria-disabled', String(cost === null || missing > 0))
    element.classList.toggle('m-mastered', cost === null)
    price.replaceChildren(...(cost === null
      ? [createRune('ᛟ'), ware.whenFull]
      : [create('span', 'm-coin'), cost.toLocaleString('en'), ...(missing > 0 ? [create('small', '', `${missing.toLocaleString('en')} short`)] : [create('small', '', 'Buy')])]))
    buy.setAttribute('aria-label', cost === null ? `${ware.name}: ${ware.whenFull.toLowerCase()}` : `Buy ${ware.name} for ${cost} gold${missing > 0 ? `, ${missing} short` : ''}`)
  }

  return { element, refresh }
}
