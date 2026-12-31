import { startModels } from './models/modelsApp'
import { button, element } from './shared/dom'
import { readStored, rememberAddress, store } from './shared/store'

type Tab = 'models' | 'tracks'

export const startShell = () => {
  const asked = new URLSearchParams(location.search).get('tab') ?? readStored('tab', 'models')
  const models = element('main', { className: 'models' })
  const tracks = element('iframe', { className: 'tracks-frame', title: 'Track listener', allow: 'autoplay; clipboard-write' })

  const open = (tab: Tab) => {
    models.hidden = tab !== 'models'
    tracks.hidden = tab !== 'tracks'
    if (tab === 'tracks' && !tracks.getAttribute('src')) tracks.src = `${location.pathname}?view=tracks`
    tabs.forEach(([name, control]) => control.setAttribute('aria-pressed', String(name === tab)))
    store('tab', tab)
    rememberAddress('tab', tab)
  }

  const tabs = (['models', 'tracks'] as const).map((tab) => [tab, button(tab === 'models' ? 'Models' : 'Tracks', () => open(tab))] as const)
  document.body.append(element('header', {}, [element('h1', { textContent: 'Beatwalker workshop' }), element('nav', {}, tabs.map(([, control]) => control))]), models, tracks)
  startModels(models, () => !models.hidden)
  open(asked === 'tracks' ? 'tracks' : 'models')
}
