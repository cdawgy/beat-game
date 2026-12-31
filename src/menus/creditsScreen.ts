import { create } from './elements'
import { createPage } from './page'
import type { MenuScreen } from './screen'

type Credit = { title: string; words: string[]; links: { label: string; address: string }[] }

const licencePage = '/licences.html'

const credits: Credit[] = [
  {
    title: 'Beatwalker',
    words: [
      '© 2026 cdawgy. Free software under the GNU Affero General Public License, version 3 or later.',
      'You may share it and change it under the same licence. It comes with no warranty.',
    ],
    links: [
      { label: 'Source code', address: 'https://github.com/cdawgy/beat-game' },
      { label: 'Read the licence', address: 'https://www.gnu.org/licenses/agpl-3.0.html' },
    ],
  },
  {
    title: 'Music engine',
    words: ['Strudel, © Strudel contributors. GNU Affero General Public License, version 3 or later.'],
    links: [{ label: 'Strudel', address: 'https://codeberg.org/uzu/strudel' }],
  },
  {
    title: '3D graphics',
    words: ['Three.js, © three.js authors. MIT License.'],
    links: [{ label: 'Three.js', address: 'https://threejs.org' }],
  },
  {
    title: 'Instruments',
    words: ['Recordings from the Versilian Community Sample Library by Versilian Studios, and VSCO 2 Community Edition by Versilian Studios and Ivy Audio. Public domain, with thanks.'],
    links: [
      { label: 'VCSL', address: 'https://github.com/sgossner/VCSL' },
      { label: 'VSCO 2', address: 'https://github.com/sgossner/VSCO-2-CE' },
    ],
  },
  {
    title: 'Lettering',
    words: ['Grenze Gotisch, Alegreya Sans and Noto Sans Runic, © their project authors. SIL Open Font License 1.1.'],
    links: [],
  },
  {
    title: 'Every licence in full',
    words: ['The complete text for the game and for each library and font inside it.'],
    links: [{ label: 'Open all licences', address: licencePage }],
  },
]

const createLink = ({ label, address }: Credit['links'][number]) => {
  const link = create('a', '', label)
  link.href = address
  link.target = '_blank'
  link.rel = 'noreferrer'
  return link
}

const createCredit = ({ title, words, links }: Credit) =>
  create('section', 'm-credit-pane glass glass-cut',
    create('h3', '', title),
    ...words.map((line) => create('p', '', line)),
    ...(links.length ? [create('p', 'm-credit-links', ...links.map(createLink))] : []),
  )

export const createCreditsScreen = (onBack: () => void): MenuScreen => {
  const page = createPage('credits', 'Credits and licences', onBack)
  page.body.append(...credits.map(createCredit))
  return { element: page.element, open() {}, close() {} }
}
