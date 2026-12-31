import type { Entry } from '../catalogue/types'
import { button, element } from '../shared/dom'

export const createList = (onSelect: (entry: Entry) => void, openCount: (entry: Entry) => number) => {
  const search = element('input', { type: 'search', placeholder: 'Search models and sounds', 'aria-label': 'Search models and sounds' })
  const rows = element('div', { className: 'rows' })
  const panel = element('aside', { className: 'list' }, [search, rows])
  let entries: Entry[] = []
  let selected = ''

  const matching = () => {
    const words = search.value.toLowerCase().split(/\s+/)
    return entries.filter((entry) => words.every((word) => `${entry.group} ${entry.name}`.toLowerCase().includes(word)))
  }

  const rowOf = (entry: Entry) => {
    const row = button(entry.name, () => onSelect(entry), 'row')
    const count = openCount(entry)
    row.dataset.entry = entry.id
    row.setAttribute('aria-current', String(entry.id === selected))
    if (count) row.append(element('span', { className: 'count', textContent: String(count), title: `${count} open notes` }))
    return row
  }

  const render = () => {
    let group = ''
    const children = matching().flatMap((entry) => {
      if (entry.group === group) return [rowOf(entry)]
      group = entry.group
      return [element('h2', { textContent: group }), rowOf(entry)]
    })
    const scrolled = rows.scrollTop
    rows.replaceChildren(...(children.length ? children : [element('p', { className: 'empty', textContent: 'Nothing matches. Try a shorter search.' })]))
    rows.scrollTop = scrolled
  }

  const reveal = () => rows.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' })

  search.oninput = render

  return {
    panel,
    render,
    reveal,
    setEntries(next: Entry[]) {
      entries = next
      render()
    },
    select(id: string) {
      selected = id
      rows.querySelectorAll<HTMLElement>('.row').forEach((row) => row.setAttribute('aria-current', String(row.dataset.entry === id)))
    },
    step(direction: number) {
      const shown = matching()
      const at = shown.findIndex((entry) => entry.id === selected)
      const next = shown[Math.max(0, Math.min(shown.length - 1, at + direction))]
      if (!next) return
      onSelect(next)
      reveal()
      if (document.activeElement !== search) rows.querySelector<HTMLElement>(`[data-entry="${next.id}"]`)?.focus()
    },
  }
}
