import { buyBoost, levelOf, nextPrice, type ShopEntry } from '../../profile/shop'
import { currentProfile } from '../../profile/profile'
import { create, createButton, createRune } from '../elements'
import { createBoostIcon } from './boostIcons'

const sparkCount = 14

const gainAt = (entry: ShopEntry, level: number) => `+${Math.round(entry.gainPerLevel * level * 100)}%`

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

export const createWare = (entry: ShopEntry, onBought: () => void) => {
  const icon = createBoostIcon(entry.id)
  const burst = create('span', 'm-burst', ...Array.from({ length: sparkCount }, createSpark))
  burst.setAttribute('aria-hidden', 'true')
  const pips = create('span', 'm-pips facets')
  const effect = create('p', 'm-effect')
  const price = create('span', 'm-price')
  const buy = createButton('m-buy m-button', () => {
    if (!buyBoost(entry)) return restart(buy, 'm-refused')
    restart(element, 'm-bought')
    pips.children[levelOf(entry.id) - 1]?.classList.add('m-new')
    onBought()
  }, price)
  const element = create('article', 'm-ware',
    create('span', 'm-altar', icon, burst),
    create('div', 'm-ware-text', create('h3', '', entry.name), create('p', '', entry.description), pips, effect),
    buy,
  )
  element.addEventListener('animationend', (event) => {
    if (event.target === element) element.classList.remove('m-bought')
  })

  const refresh = () => {
    const level = levelOf(entry.id)
    const cost = nextPrice(entry)
    const missing = cost === null ? 0 : cost - currentProfile().gold
    pips.replaceChildren(...Array.from({ length: entry.highestLevel }, (_, index) => create('i', index < level ? 'filled' : '')))
    pips.setAttribute('role', 'img')
    pips.setAttribute('aria-label', `Level ${level} of ${entry.highestLevel}`)
    effect.replaceChildren(
      create('strong', '', level ? `${gainAt(entry, level)} now` : 'No bonus yet'),
      ...(cost === null ? [] : [create('span', '', `${gainAt(entry, level + 1)} next`)]),
    )
    buy.setAttribute('aria-disabled', String(cost === null || missing > 0))
    element.classList.toggle('m-mastered', cost === null)
    price.replaceChildren(...(cost === null
      ? [createRune('ᛟ'), 'Mastered']
      : [create('span', 'm-coin'), cost.toLocaleString('en'), ...(missing > 0 ? [create('small', '', `${missing.toLocaleString('en')} short`)] : [create('small', '', 'Buy')])]))
    buy.setAttribute('aria-label', cost === null ? `${entry.name} mastered` : `Buy ${entry.name} for ${cost} gold${missing > 0 ? `, ${missing} short` : ''}`)
  }

  return { element, refresh }
}
