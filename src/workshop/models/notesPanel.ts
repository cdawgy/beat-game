import { addNote, markNote, readNotes, type Note, type NoteTarget } from '../shared/api'
import { button, checkbox, element } from '../shared/dom'
import { showError } from '../shared/errorBanner'
import { readStored, store } from '../shared/store'

const noteOf = (note: Note, onMark: (isDone: boolean) => void) =>
  element('li', { className: note.status === 'done' ? 'done' : '' }, [
    element('p', { textContent: note.comment }),
    ...(note.reply ? [element('p', { className: 'reply', textContent: `Reply: ${note.reply}` })] : []),
    element('footer', {}, [element('time', { textContent: new Date(note.createdAt).toLocaleString() }), checkbox('Done', note.status === 'done', onMark)]),
  ])

export const createNotesPanel = (onNotes: () => void, onBack: () => void) => {
  const title = element('h2')
  const where = element('p', { className: 'where' })
  const back = button('Back to the model', onBack, 'small')
  const comment = element('textarea', { rows: 5, placeholder: 'What should change? Ctrl+Enter saves.', 'aria-label': 'Comment' })
  const history = element('ul', { className: 'history' })
  let notes: Note[] = []
  let target: NoteTarget | undefined

  const render = () => {
    const own = notes.filter((note) => note.id === target?.id).reverse()
    history.replaceChildren(
      ...(own.length
        ? own.map((note) => noteOf(note, (isDone) => update(markNote(note, isDone ? 'done' : 'open'))))
        : [element('li', { className: 'empty', textContent: 'No notes on this yet.' })]),
    )
    onNotes()
  }

  const update = async (request: Promise<Note[]>) => {
    try {
      notes = await request
      render()
      return true
    } catch (error) {
      showError((error as Error).message)
      return false
    }
  }

  const save = async () => {
    const text = comment.value.trim()
    if (!text || !target) return
    const savedFor = target.id
    if (!(await update(addNote(target, text)))) return
    store(`draft.${savedFor}`, '')
    if (target.id === savedFor) comment.value = ''
  }

  comment.oninput = () => target && store(`draft.${target.id}`, comment.value)
  comment.onkeydown = (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) save()
  }
  import.meta.hot?.on('workshop:notes', () => update(readNotes()))
  update(readNotes())

  return {
    panel: element('aside', { className: 'notes' }, [title, where, back, comment, button('Save note', save, 'primary'), history]),
    openCount: (id: string) => notes.filter((note) => note.id === id && note.status === 'open').length,
    show(next: NoteTarget, isSound = false) {
      target = next
      title.textContent = next.name
      where.textContent = next.sourceFile
      back.hidden = !isSound
      comment.value = readStored(`draft.${next.id}`, '')
      render()
    },
    write: () => comment.focus(),
  }
}
