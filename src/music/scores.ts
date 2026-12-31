import greenParts from './greenParts.strudel?raw'
import { bossSections, zoneSections } from './sections'
import { scaleSteps, type Track } from './trackList'

const instruments: Record<string, string> = import.meta.glob('./instruments/*.strudel', { query: '?raw', import: 'default', eager: true })
const pieces = import.meta.glob<string>('./genres/*/*.strudel', { query: '?raw', import: 'default' })

const bloomingSets = new Set(['amapiano', 'afrobeat', 'gqom', 'soukous', 'kuduro'])

const written = (value: unknown) => JSON.stringify(value).replaceAll('"', "'")

const loadPiece = (id: string) => {
  const load = pieces[`./genres/${id}.strudel`]
  if (!load) throw new Error(`There is no src/music/genres/${id}.strudel`)
  return load()
}

export const loadScore = async ({ id, setId, tonic, mode, isBoss }: Track) =>
  [
    `const tonic = ${tonic}`,
    `const scaleSteps = ${written(scaleSteps[mode])}`,
    `const sections = ${written(isBoss ? bossSections : zoneSections)}`,
    ...Object.values(instruments),
    await loadPiece(id),
    ...(!isBoss && bloomingSets.has(setId) ? [greenParts] : []),
  ].join('\n\n')
