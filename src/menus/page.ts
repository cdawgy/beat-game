import { create, createButton, createRune } from './elements'

export const createPage = (name: string, title: string, onBack: () => void, backLabel = 'Back') => {
  const heading = create('h2', 'm-page-title', title)
  heading.id = `m-${name}-title`
  heading.tabIndex = -1
  const aside = create('div', 'm-page-aside')
  const back = createButton('m-back', onBack, createRune('ᚲ'), create('span', '', backLabel), create('kbd', '', 'Esc'))
  const body = create('div', 'm-page-body')
  const element = create('section', `m-screen m-page m-${name}`, create('header', 'm-page-header', back, heading, aside), body)
  element.setAttribute('aria-labelledby', heading.id)
  return { element, heading, aside, body }
}
