import { mkdir, readdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'

const folder = resolve(import.meta.dirname, 'workshop')
const route = '/__workshop/'
const largestBody = 64 * 1024
const longestText = 4000

type Entry = Record<string, unknown>

class Refusal extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const fileOf = (collection: string) => join(folder, `${collection}.json`)

const readEntries = async (collection: string): Promise<Entry[]> => {
  const text = await readFile(fileOf(collection), 'utf8').catch(() => '[]')
  try {
    const entries = JSON.parse(text)
    if (Array.isArray(entries)) return entries
  } catch {}
  throw new Refusal(409, `workshop/${collection}.json is not a valid JSON list, so it was left alone`)
}

const writeEntries = async (collection: string, entries: Entry[]) => {
  await mkdir(folder, { recursive: true })
  const draft = `${fileOf(collection)}.tmp`
  await writeFile(draft, `${JSON.stringify(entries, null, 2)}\n`)
  await rename(draft, fileOf(collection))
}

const textFrom = (body: Entry, key: string) => {
  const value = body[key]
  if (typeof value !== 'string' || value.length > longestText) throw new Refusal(400, `"${key}" must be text up to ${longestText} characters`)
  return value
}

const numbersFrom = (value: unknown) => {
  const entries = Object.entries((value ?? {}) as Entry)
  if (!entries.every(([, each]) => typeof each === 'number' && Number.isFinite(each))) throw new Refusal(400, '"values" must hold numbers only')
  return Object.fromEntries(entries)
}

const creators: Record<string, (body: Entry) => Entry> = {
  notes: (body) => ({
    id: textFrom(body, 'id'),
    name: textFrom(body, 'name'),
    kind: textFrom(body, 'kind'),
    sourceFile: textFrom(body, 'sourceFile'),
    comment: textFrom(body, 'comment'),
    status: 'open',
    createdAt: new Date().toISOString(),
    reply: '',
  }),
  mixes: (body) => ({
    trackId: textFrom(body, 'trackId'),
    title: textFrom(body, 'title'),
    note: textFrom(body, 'note'),
    values: numbersFrom(body.values),
    createdAt: new Date().toISOString(),
  }),
}

const updateStatus = (entries: Entry[], body: Entry) => {
  const status = textFrom(body, 'status')
  if (status !== 'open' && status !== 'done') throw new Refusal(400, '"status" must be open or done')
  const found = entries.find((entry) => entry.id === body.id && entry.createdAt === body.createdAt)
  if (!found) throw new Refusal(404, 'That note is no longer in the file')
  found.status = status
  return entries
}

const readBody = async (request: IncomingMessage): Promise<Entry> => {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > largestBody) throw new Refusal(413, 'Too much to save')
    chunks.push(chunk)
  }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (body && typeof body === 'object') return body
  } catch {}
  throw new Refusal(400, 'The body must be a JSON object')
}

const isSameOrigin = ({ headers, method }: IncomingMessage) => {
  const site = headers['sec-fetch-site']
  if (site && site !== 'same-origin') return false
  if (method === 'GET') return true
  return headers.origin === `http://${headers.host}` && headers['content-type'] === 'application/json'
}

let lastWrite: Promise<unknown> = Promise.resolve()
const oneAtATime = <Result>(task: () => Promise<Result>) => {
  const next = lastWrite.then(task, task)
  lastWrite = next
  return next
}

const handle = async (request: IncomingMessage, collection: string) => {
  if (!isSameOrigin(request)) throw new Refusal(403, 'Only the workshop page may use this')
  if (request.method === 'GET') return readEntries(collection)
  const body = await readBody(request)
  return oneAtATime(async () => {
    const entries = await readEntries(collection)
    if (request.method === 'POST') entries.push(creators[collection](body))
    else if (request.method === 'PATCH' && collection === 'notes') updateStatus(entries, body)
    else throw new Refusal(405, 'Not allowed')
    await writeEntries(collection, entries)
    return entries
  })
}

const reply = (response: ServerResponse, status: number, body: unknown) => {
  response.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' })
  response.end(JSON.stringify(body))
}

const workshop = (): Plugin => ({
  name: 'beatwalker-workshop',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(async (request, response, next) => {
      const url = request.url?.split('?')[0] ?? ''
      if (!url.startsWith(route)) return next()
      const collection = url.slice(route.length)
      if (!(collection in creators)) return reply(response, 404, { error: 'Unknown address' })
      try {
        reply(response, 200, await handle(request, collection))
      } catch (error) {
        reply(response, error instanceof Refusal ? error.status : 500, { error: (error as Error).message })
      }
    })
    const announce = (file: string) => {
      const collection = Object.keys(creators).find((each) => resolve(file) === fileOf(each))
      if (collection) server.ws.send({ type: 'custom', event: `workshop:${collection}` })
    }
    server.watcher.on('add', announce).on('change', announce).on('unlink', announce)
  },
  async hotUpdate({ file, type, server }) {
    if (this.environment.name !== 'client') return
    if (file.startsWith(folder)) return []
    if (type === 'delete' || !file.startsWith(join(server.config.root, 'src')) || !file.endsWith('.ts')) return
    try {
      await this.environment.transformRequest(`/${relative(server.config.root, file)}`)
    } catch (error) {
      this.environment.hot.send({ type: 'custom', event: 'workshop:broken', data: { message: (error as Error).message } })
      return []
    }
  },
})

const piecesNeeded: Record<string, string[]> = {
  'src/weapons/weaponList.ts': ['rules.ts', 'look.ts'],
  'src/relics/relicList.ts': ['rules.ts', 'look.ts'],
  'src/bosses/bossList.ts': ['rules.ts', 'look.ts'],
  'src/enemies/enemyList.ts': ['rules.ts', 'look.ts'],
  'src/music/genres/genreList.ts': ['set.ts', 'voices.ts'],
}

const piecesMissing = async (list: string) => {
  const listed = await readFile(resolve(import.meta.dirname, list), 'utf8')
  const folders = (await readdir(resolve(import.meta.dirname, dirname(list)), { withFileTypes: true })).filter((entry) => entry.isDirectory())
  const missingFrom = async ({ name }: { name: string }) => {
    const files = await readdir(resolve(import.meta.dirname, dirname(list), name))
    const missing = piecesNeeded[list].filter((piece) => !files.includes(piece)).map((piece) => `${dirname(list)}/${name} needs a ${piece}`)
    return listed.includes(`'./${name}/`) ? missing : [...missing, `${name} is not in the list in ${list}`]
  }
  return (await Promise.all(folders.map(missingFrom))).flat()
}

const pieces = (): Plugin => ({
  name: 'beatwalker-pieces',
  async buildStart() {
    const missing = (await Promise.all(Object.keys(piecesNeeded).map(piecesMissing))).flat()
    if (missing.length) this.error(missing.join('\n'))
  },
})

const licencePage = 'licences.html'

const licenceOf = async (place: string) => {
  const root = resolve(import.meta.dirname, place)
  const { name, version, license, author } = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
  const files = (await readdir(root)).filter((file) => /^(licen[cs]e|notice)/i.test(file)).sort()
  const texts = await Promise.all(files.map((file) => readFile(join(root, file), 'utf8')))
  const maker = typeof author === 'string' ? author.replace(/\s*<.*?>/, '') : author?.name
  return { title: `${name} ${version}`, text: texts.join('\n\n').trim() || `${license}${maker ? `, by ${maker}` : ''}` }
}

const gatherLicences = async () => {
  const { packages } = JSON.parse(await readFile(resolve(import.meta.dirname, 'package-lock.json'), 'utf8')) as { packages: Record<string, { dev?: boolean }> }
  const shipped = Object.keys(packages).filter((place) => place && !packages[place].dev)
  const titlesOfText = new Map<string, Set<string>>()
  const add = (title: string, text: string) => titlesOfText.set(text, (titlesOfText.get(text) ?? new Set()).add(title))
  add('Beatwalker', (await readFile(resolve(import.meta.dirname, 'LICENSE'), 'utf8')).trim())
  for (const { title, text } of await Promise.all(shipped.map(licenceOf))) add(title, text)
  return [...titlesOfText].map(([text, titles]) => ({ titles: [...titles], text }))
}

const escaped = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

const writeLicencePage = async () => {
  const sections = (await gatherLicences()).map(({ titles, text }) => `<h2>${titles.map(escaped).join(', ')}</h2>\n<pre>${escaped(text)}</pre>`)
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Beatwalker licences</title>
<style>body{max-width:50rem;margin:0 auto;padding:1.5rem;background:#1d1330;color:#fff3d6;font:1rem/1.5 system-ui,sans-serif}h1,h2{color:#ffdf8a}h2{margin-top:2.5rem;font-size:1.1rem}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:.875rem}</style>
<h1>Beatwalker licences</h1>
<p>The full licence of the game and of every library and font that comes with it.</p>
${sections.join('\n')}
</html>
`
}

const licences = (): Plugin => ({
  name: 'beatwalker-licences',
  configureServer(server) {
    server.middlewares.use(async (request, response, next) => {
      if (request.url?.split('?')[0] !== `/${licencePage}`) return next()
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      response.end(await writeLicencePage())
    })
  },
  async generateBundle() {
    this.emitFile({ type: 'asset', fileName: licencePage, source: await writeLicencePage() })
  },
})

export default defineConfig({ plugins: [workshop(), pieces(), licences()] })
