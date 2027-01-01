import { mostResurrections } from '../profile/prices'
import { createElement, elementById } from './elements'
import { createSettlingGuard, isPressKey } from './settlingGuard'

const readingMilliseconds = 700
const otherButtonKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']

export const createFallenScreen = () => {
  const screen = elementById('fallen')
  const held = elementById('fallen-held')
  const riseButton = elementById<HTMLButtonElement>('rise')
  const endButton = elementById<HTMLButtonElement>('end-run')
  const guard = createSettlingGuard(readingMilliseconds)
  let rise = () => {}
  let end = () => {}

  const closeWith = (answer: () => void) => {
    if (screen.hidden || guard.isSettling()) return
    screen.hidden = true
    answer()
  }

  riseButton.addEventListener('click', () => closeWith(rise))
  endButton.addEventListener('click', () => closeWith(end))
  addEventListener('keydown', (event) => {
    if (screen.hidden) return
    if (isPressKey(event) && (event.repeat || guard.isSettling())) event.preventDefault()
    if (!otherButtonKeys.includes(event.key)) return
    event.preventDefault()
    if (!event.repeat) (document.activeElement === riseButton ? endButton : riseButton).focus()
  })

  return {
    offer(count: number, onRise: () => void, onEnd: () => void) {
      rise = onRise
      end = onEnd
      const words = `${count} ${count === 1 ? 'resurrection' : 'resurrections'} left`
      held.setAttribute('aria-label', words)
      held.replaceChildren(...Array.from({ length: mostResurrections }, (_, place) => createElement('i', place < count ? 'held' : '')), createElement('strong', '', words))
      screen.hidden = false
      guard.restart()
      riseButton.focus({ preventScroll: true })
    },
  }
}
