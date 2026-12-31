import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, realpathSync, rmSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { Readable, Writable } from 'node:stream'
import { createLogger, createServer } from 'vite'

const root = resolve(import.meta.dirname, '../..')
const commandMilliseconds = 90000
const host = 'game.test'
export const origin = `https://${host}`

const findChromium = () => {
  const cache = join(homedir(), '.cache/ms-playwright')
  const shells = readdirSync(cache).filter((name) => name.startsWith('chromium_headless_shell-')).sort().reverse()
  const found = shells.map((name) => join(cache, name, 'chrome-headless-shell-linux64/chrome-headless-shell')).find(existsSync)
  if (!found) throw new Error(`There is no headless Chromium in ${cache}`)
  return found
}

const startVite = async (report) => {
  const logger = createLogger('silent')
  logger.error = (message) => report(`vite: ${message}`)
  return createServer({
    root,
    appType: 'mpa',
    customLogger: logger,
    cacheDir: join(import.meta.dirname, '.vite'),
    server: { middlewareMode: true, hmr: false, ws: false, watch: null, allowedHosts: [host], forwardConsole: false, fs: { allow: [root, realpathSync(join(root, 'node_modules'))] } },
    optimizeDeps: { entries: ['index.html', 'sketches/checks/inPage.js'] },
  })
}

class Reply extends Writable {
  statusCode = 200
  headersSent = false
  headers = {}
  chunks = []

  setHeader(name, value) {
    this.headers[name.toLowerCase()] = value
    return this
  }

  getHeader(name) {
    return this.headers[name.toLowerCase()]
  }

  removeHeader(name) {
    delete this.headers[name.toLowerCase()]
  }

  writeHead(status, ...rest) {
    this.statusCode = status
    Object.entries(rest.find((each) => typeof each === 'object') ?? {}).forEach(([name, value]) => this.setHeader(name, value))
    this.headersSent = true
    return this
  }

  _write(chunk, _, done) {
    this.chunks.push(Buffer.from(chunk))
    done()
  }
}

const answer = (vite, { url, method, headers }) =>
  new Promise((done) => {
    const { pathname, search } = new URL(url)
    const request = Object.assign(Readable.from([]), { url: pathname + search, originalUrl: pathname + search, method, socket: {}, headers: { ...Object.fromEntries(Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value])), host } })
    const reply = new Reply()
    reply.on('finish', () =>
      done({
        responseCode: reply.statusCode,
        responseHeaders: Object.entries(reply.headers).flatMap(([name, value]) => [value].flat().map((each) => ({ name, value: String(each) }))),
        body: Buffer.concat(reply.chunks).toString('base64'),
      }),
    )
    vite.middlewares(request, reply, (error) => {
      reply.statusCode = error ? 500 : 404
      reply.end(error?.message)
    })
  })

const profilePrefix = 'beatwalker-check-'

const isRunning = (pid) => {
  try {
    return process.kill(pid, 0)
  } catch {
    return false
  }
}

const clearAbandonedProfiles = () => {
  const abandoned = readdirSync(tmpdir()).filter((name) => name.startsWith(profilePrefix) && !isRunning(Number(name.slice(profilePrefix.length).split('-')[0])))
  for (const name of abandoned) rmSync(join(tmpdir(), name), { recursive: true, force: true })
}

const startChromium = () => {
  clearAbandonedProfiles()
  const profile = mkdtempSync(join(tmpdir(), `${profilePrefix}${process.pid}-`))
  const flags = ['--remote-debugging-pipe', '--no-sandbox', `--user-data-dir=${profile}`, '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--window-size=640,360', 'about:blank']
  const libraries = [join(homedir(), '.cache/chrome-libs'), process.env.LD_LIBRARY_PATH].filter(Boolean).join(':')
  const browser = spawn(findChromium(), flags, { detached: true, stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], env: { ...process.env, LD_LIBRARY_PATH: libraries } })
  const waiting = new Map()
  const listeners = new Set()
  let lastId = 0
  let buffered = []
  let failure

  const abandon = (reason) => {
    failure ??= new Error(reason)
    waiting.forEach(({ fail }) => fail(failure))
    waiting.clear()
  }
  browser.on('error', (error) => abandon(`Chromium did not start: ${error.message}`))
  browser.on('exit', (code, signal) => abandon(`Chromium stopped (${signal ?? code})`))
  browser.stdio[3].on('error', () => {})
  browser.stdio[4].on('data', (chunk) => {
    let start = 0
    for (let end = chunk.indexOf(0); end >= 0; end = chunk.indexOf(0, start)) {
      const { id, result, error, method, params, sessionId } = JSON.parse(Buffer.concat([...buffered, chunk.subarray(start, end)]).toString())
      buffered = []
      start = end + 1
      if (!id) listeners.forEach((listener) => listener(method, params, sessionId))
      else if (error) waiting.get(id)?.fail(new Error(error.message))
      else waiting.get(id)?.done(result)
      waiting.delete(id)
    }
    buffered.push(chunk.subarray(start))
  })

  const send = (method, params = {}, sessionId) =>
    new Promise((done, fail) => {
      if (failure) return fail(failure)
      const id = ++lastId
      const timer = setTimeout(() => fail(new Error(`Chromium did not answer ${method}`)), commandMilliseconds)
      waiting.set(id, { done: (result) => (clearTimeout(timer), done(result)), fail: (error) => (clearTimeout(timer), fail(error)) })
      browser.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`)
    })

  const kill = () => {
    try {
      process.kill(-browser.pid, 'SIGKILL')
    } catch {}
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  }

  return { send, listen: (listener) => listeners.add(listener), kill }
}

const harmlessWarnings = /cannot schedule sounds in the past|took too long|failed to set audio interface/
const loggedError = /\[[\w-]+\] error:/

const consoleProblem = ({ type, args }) => {
  const text = args.map(({ value, description }) => description ?? value).join(' ')
  const isBroken = type === 'error' || type === 'assert' || (type === 'warning' && !harmlessWarnings.test(text)) || loggedError.test(text)
  return isBroken ? `console: ${text.startsWith('%c') ? String(args[0].value).slice(2) : text}` : null
}

const silentSocket = 'window.WebSocket = class extends EventTarget { send() {} close() {} }'

const openPage = async (browser, vite) => {
  const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true })
  const send = (method, params) => browser.send(method, params, sessionId)
  const problems = []
  const addresses = new Map()
  const notices = {
    'Runtime.exceptionThrown': ({ exceptionDetails: { text, exception } }) => `page error: ${exception?.description ?? exception?.value ?? text}`,
    'Runtime.consoleAPICalled': consoleProblem,
    'Network.requestWillBeSent': ({ requestId, request }) => void addresses.set(requestId, request.url),
    'Network.responseReceived': ({ response: { status, url } }) => (status >= 400 ? `request: ${status} ${new URL(url).pathname}` : null),
    'Network.loadingFailed': ({ requestId, errorText, canceled }) => (canceled || errorText === 'net::ERR_ABORTED' ? null : `request: ${errorText} ${addresses.get(requestId)}`),
  }
  browser.listen((method, params, from) => {
    if (from === sessionId && method === 'Fetch.requestPaused') answer(vite, params.request).then((reply) => send('Fetch.fulfillRequest', { requestId: params.requestId, ...reply })).catch(() => {})
    const problem = from === sessionId && notices[method]?.(params)
    if (problem) problems.push(problem)
  })
  await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map((method) => send(method)))
  await send('Page.addScriptToEvaluateOnNewDocument', { source: silentSocket })
  await send('Fetch.enable', { patterns: [{ urlPattern: `${origin}/*` }] })

  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)
    return result.value
  }

  const goTo = async (address) => {
    const { errorText } = await send('Page.navigate', { url: address })
    if (errorText) throw new Error(`${address} did not load: ${errorText}`)
    await until(() => evaluate(`document.readyState === 'complete'`), 'the page to load')
  }

  const close = () => browser.send('Target.closeTarget', { targetId })

  return { send, evaluate, goTo, close, problems }
}

export const sleep = (milliseconds) => new Promise((done) => setTimeout(done, milliseconds))

export const until = async (condition, what, milliseconds = 60000) => {
  const end = Date.now() + milliseconds
  while (Date.now() < end) {
    if (await condition().catch(() => false)) return
    await sleep(200)
  }
  throw new Error(`Gave up waiting for ${what}`)
}

export const summarised = (problems, most) => {
  const counts = problems.reduce((found, problem) => {
    const line = problem.split(/\n\s+at /)[0].replace(/\s+/g, ' ').replaceAll(origin, '').slice(0, 220)
    return found.set(line, (found.get(line) ?? 0) + 1)
  }, new Map())
  const lines = [...counts].map(([line, count]) => `  ${count > 1 ? `${count}x ` : ''}${line}`)
  return lines.length > most ? [...lines.slice(0, most - 1), `  and ${lines.length - most + 1} more kinds of error`] : lines
}

export const withBrowser = async (milliseconds, work) => {
  const serverProblems = []
  let browser
  let vite
  const stop = (reason, code) => {
    console.log(reason)
    process.exit(code)
  }
  process.on('exit', () => browser?.kill())
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => stop(`Stopped by ${signal}`, 130))
  process.stdout.on('error', () => process.exit(1))
  const watchdog = setTimeout(() => stop('The check took too long and was stopped', 1), milliseconds)
  try {
    vite = await startVite((problem) => serverProblems.push(problem))
    browser = startChromium()
    await work({ openPage: () => openPage(browser, vite), serverProblems })
  } catch (error) {
    console.log(`The check failed: ${error.message}`)
    summarised(serverProblems, 6).forEach((line) => console.log(line))
    process.exitCode = 1
  } finally {
    clearTimeout(watchdog)
    browser?.kill()
    await Promise.race([vite?.close(), sleep(3000)])
    process.exit()
  }
}
