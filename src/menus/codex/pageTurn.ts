import { currentSettings } from '../../profile/profile'
import { create } from '../elements'

const halfMilliseconds = 190
const baseClass = 'm-leaf glass glass-cut'
const onePage = '(max-width: 760px)'

export const createPageTurn = (book: HTMLElement) => {
  const leaf = create('div', baseClass)
  leaf.setAttribute('aria-hidden', 'true')
  book.append(leaf)
  let pending: (() => void) | null = null

  const settle = () => {
    pending?.()
    pending = null
  }

  const sweep = (from: number, to: number, side: 'm-leaf-left' | 'm-leaf-right') => {
    leaf.className = `${baseClass} m-turning ${side}`
    return leaf.animate(
      [{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }],
      { duration: halfMilliseconds, easing: from ? 'ease-out' : 'ease-in', fill: 'forwards' },
    )
  }

  return (direction: number, swap: () => void) => {
    settle()
    leaf.getAnimations().forEach((animation) => animation.cancel())
    leaf.className = baseClass
    if (currentSettings().reducedMotion || !direction) return swap()
    const isSingle = matchMedia(onePage).matches
    const isForward = direction > 0
    const first = isForward || isSingle ? 'm-leaf-right' : 'm-leaf-left'
    const second = !isForward || isSingle ? 'm-leaf-right' : 'm-leaf-left'
    const edge = isForward || isSingle ? -90 : 90
    pending = swap
    sweep(0, edge, first).finished.then(() => {
      if (pending !== swap) return
      settle()
      sweep(isSingle ? edge : -edge, 0, second).finished.then(() => (leaf.className = baseClass), () => {})
    }, () => {})
  }
}
