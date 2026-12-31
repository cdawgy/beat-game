import { create, createButton } from './elements'

export const createForwardButton = (label: string, onPress: () => void) => {
  const words = create('span', '', label)
  const button = createButton('m-forward action glass glass-long', () => {
    if (button.getAttribute('aria-disabled') !== 'true' && button.getAttribute('aria-busy') !== 'true') onPress()
  }, words)
  button.dataset.autofocus = ''

  return {
    element: button,
    allow: (isAllowed: boolean) => button.setAttribute('aria-disabled', String(!isAllowed)),
    wait(busyLabel: string) {
      button.setAttribute('aria-busy', 'true')
      words.textContent = busyLabel
    },
    settle() {
      button.removeAttribute('aria-busy')
      words.textContent = label
    },
  }
}
