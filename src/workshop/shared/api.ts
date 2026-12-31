export type Note = { id: string; name: string; kind: string; sourceFile: string; comment: string; status: 'open' | 'done'; createdAt: string; reply?: string }
export type Mix = { trackId: string; title: string; note: string; values: Record<string, number>; createdAt: string }
export type NoteTarget = Pick<Note, 'id' | 'name' | 'kind' | 'sourceFile'>

const send = async <Result>(collection: 'notes' | 'mixes', method = 'GET', body?: unknown): Promise<Result> => {
  const response = await fetch(`/__workshop/${collection}`, {
    method,
    headers: body ? { 'content-type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  })
  const answer = await response.json()
  if (!response.ok) throw new Error(answer.error)
  return answer
}

export const readNotes = () => send<Note[]>('notes')
export const addNote = (target: NoteTarget, comment: string) => send<Note[]>('notes', 'POST', { ...target, comment })
export const markNote = ({ id, createdAt }: Note, status: Note['status']) => send<Note[]>('notes', 'PATCH', { id, createdAt, status })
export const readMixes = () => send<Mix[]>('mixes')
export const addMix = (mix: Omit<Mix, 'createdAt'>) => send<Mix[]>('mixes', 'POST', mix)
