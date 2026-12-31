import '../styles/beforeRun.css'
import '../styles/guide.css'
import { changeProfile } from '../../profile/profile'
import { create, createButton } from '../elements'
import { createPage } from '../page'
import type { MenuScreen } from '../screen'
import { guideSteps } from './guideSteps'

const stepOfKey: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, KeyA: -1, KeyD: 1 }

type GuideScreenOptions = { onClose: () => void; onFinish: () => void }

export const createGuideScreen = ({ onClose, onFinish }: GuideScreenOptions): MenuScreen => {
  const page = createPage('guide', 'How to play', onClose, 'Skip')
  const window = create('div', 'm-guide-window glass glass-cut')
  const title = create('h3', '')
  const text = create('p', '')
  const words = create('div', 'm-guide-words', title, text)
  words.setAttribute('aria-live', 'polite')
  const progress = create('div', 'm-guide-progress facets', ...guideSteps.map(() => create('i', '')))
  progress.setAttribute('role', 'img')
  const label = create('span', '')
  const earlier = createButton('m-button', () => present(current - 1), 'Previous')
  const onward = createButton('m-forward action glass glass-long', () => (current === guideSteps.length - 1 ? onFinish() : present(current + 1)), label)
  onward.dataset.autofocus = ''
  let current = 0
  let release = () => {}

  const clear = () => {
    release()
    release = () => {}
    window.replaceChildren()
  }

  const present = (step: number) => {
    clear()
    current = step
    const picture = guideSteps[step].draw()
    release = picture.release
    window.append(picture.element)
    title.textContent = guideSteps[step].title
    text.textContent = guideSteps[step].text
    label.textContent = step === guideSteps.length - 1 ? 'Choose your hero' : 'Next'
    ;[...progress.children].forEach((facet, index) => facet.classList.toggle('filled', index <= step))
    progress.setAttribute('aria-label', `Step ${step + 1} of ${guideSteps.length}`)
    if (!step && earlier === document.activeElement) onward.focus()
    earlier.style.visibility = step ? '' : 'hidden'
  }

  page.body.append(create('div', 'm-guide-hall', window, words, create('div', 'm-guide-steps', earlier, progress, onward)))

  return {
    element: page.element,
    open() {
      changeProfile({ hasSeenGuide: true })
      present(0)
    },
    close: clear,
    handleKey(event) {
      const step = stepOfKey[event.code]
      if (!step) return false
      if (guideSteps[current + step]) present(current + step)
      return true
    },
  }
}
