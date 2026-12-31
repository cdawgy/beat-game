import { createElement } from './elements'

const secondsOfThanks = 1.6
const invitation = 'Copy link'

const linkTo = (seed: string) => {
  const address = new URL(location.href)
  address.searchParams.set('seed', seed)
  return address.href
}

const createCopyButton = (seed: string) => {
  const button = createElement('button', '', invitation)
  button.type = 'button'
  button.setAttribute('aria-label', `Copy a link to replay seed ${seed}`)
  button.addEventListener('click', async () => {
    const isCopied = await navigator.clipboard.writeText(linkTo(seed)).then(() => true, () => false)
    button.textContent = isCopied ? 'Copied' : 'Could not copy'
    setTimeout(() => (button.textContent = invitation), secondsOfThanks * 1000)
  })
  return button
}

export const isInSeedLabel = ({ target }: Event) => target instanceof Element && target.closest('.seed') !== null

export const showSeed = (seed: string) => {
  for (const label of document.querySelectorAll('.seed')) label.replaceChildren('Map seed', createElement('code', '', seed), createCopyButton(seed))
}
