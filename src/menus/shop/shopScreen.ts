import { currentProfile } from '../../profile/profile'
import { goldSpent, refundEverything, shopEntries } from '../../profile/shop'
import { create, createButton } from '../elements'
import { createPage } from '../page'
import type { MenuScreen } from '../screen'
import { createWare } from './wares'

const countingMilliseconds = 450

const createPurse = () => {
  const amount = create('strong', '')
  const purse = create('p', 'm-purse', create('span', 'm-coin'), amount, create('span', '', 'gold'))
  purse.setAttribute('role', 'status')
  let shown = 0
  let frame = 0
  const write = (value: number) => {
    shown = value
    amount.textContent = value.toLocaleString('en')
  }
  const countTo = (target: number) => {
    const from = shown
    const startedAt = performance.now()
    const tick = (time: number) => {
      const share = Math.min(1, Math.max(0, time - startedAt) / countingMilliseconds)
      write(Math.round(from + (target - from) * share))
      if (share < 1) frame = requestAnimationFrame(tick)
    }
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(tick)
  }
  const set = (value: number) => {
    cancelAnimationFrame(frame)
    write(value)
  }
  return { element: purse, set, countTo }
}

export const createShopScreen = (onBack: () => void): MenuScreen => {
  const page = createPage('shop', 'The Rune Smith', onBack)
  const purse = createPurse()
  const settle = () => {
    wares.forEach((ware) => ware.refresh())
    purse.countTo(currentProfile().gold)
    refreshRefund()
  }
  const wares = shopEntries.map((entry) => createWare(entry, settle))
  const refund = createButton('m-button m-refund', () => {
    if (!goldSpent()) return
    refundEverything()
    settle()
  })
  const refreshRefund = () => {
    const spent = goldSpent()
    refund.setAttribute('aria-disabled', String(!spent))
    refund.textContent = spent ? `Refund everything, ${spent.toLocaleString('en')} gold back` : 'Nothing to refund yet'
  }
  page.aside.append(purse.element)
  page.body.append(
    create('p', 'm-lede', 'Gold buys small, lasting boosts. You keep it when you fall, and you can take it all back for free.'),
    create('div', 'm-wares glass glass-cut', ...wares.map((ware) => ware.element)),
    refund,
  )

  return {
    element: page.element,
    open() {
      purse.set(currentProfile().gold)
      wares.forEach((ware) => ware.refresh())
      refreshRefund()
    },
    close() {
      wares.forEach((ware) => ware.element.classList.remove('m-bought'))
    },
  }
}
