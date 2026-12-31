import { writeFileSync } from 'node:fs'
import { extname } from 'node:path'
import { parseArgs } from 'node:util'
import { origin, sleep, summarised, until, withBrowser } from './harness.mjs'

const { values, positionals } = parseArgs({ allowPositionals: true, options: { seconds: { type: 'string', default: '15' }, shot: { type: 'string' }, phone: { type: 'boolean', default: false } } })
const seconds = Number(values.seconds)
if (!positionals.length || !(seconds > 0)) {
  console.log('Use: node sketches/checks/browser.mjs "level=dragonRoad&realm=2" ["<more>"] [--seconds 15] [--shot file.png] [--phone]')
  process.exit(1)
}

const mostLines = 25
const playing = { phone: { width: 390, height: 844, deviceScaleFactor: 0.5, mobile: true }, desktop: { width: 640, height: 360, deviceScaleFactor: 0.5, mobile: false } }
const pictured = { phone: { ...playing.phone, deviceScaleFactor: 2 }, desktop: { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false } }
const headings = ['KeyD', 'KeyS', 'KeyA', 'KeyW']
const secondsPerHeading = 1.5

const device = values.phone ? 'phone' : 'desktop'

const shotName = (number) => {
  if (positionals.length === 1) return values.shot
  const ending = extname(values.shot)
  return `${values.shot.slice(0, values.shot.length - ending.length)}-${number}${ending || '.png'}`
}

const click = async (page, selector, what) => {
  await until(
    () => page.evaluate(`(() => { const button = document.querySelector('${selector}'); if (!button || !button.offsetParent || button.getAttribute('aria-disabled') === 'true') return false; button.click(); return true })()`),
    what,
  )
}

const startState = `window.beatwalker && window.beatwalker.phase() !== 'waiting' ? 'running' : document.querySelector('.m-best-run').textContent.startsWith('The music failed') ? 'failed' : ''`

const enterRun = async (page) => {
  await until(() => page.evaluate(`!!document.querySelector('.menus')?.dataset.screen`), 'the menus')
  await page.evaluate(`document.querySelector('.m-guide:not([hidden]) .m-back')?.click()`)
  await click(page, '.menus .m-play', 'the Play button')
  await until(() => page.evaluate(`document.querySelector('.menus').dataset.screen === 'heroes'`), 'the hero screen')
  await click(page, '.menus section:not([hidden]) .m-forward', 'the Next button')
  await until(() => page.evaluate(`document.querySelector('.menus').dataset.screen === 'levels'`), 'the level screen')
  await click(page, '.menus section:not([hidden]) .m-forward', 'the Begin button')
  let started
  await until(async () => (started = await page.evaluate(startState)), 'the run to start')
  if (started === 'failed') throw new Error('the music failed to start')
}

const turn = (heading) => `(() => {
  for (const code of ${JSON.stringify(headings)}) dispatchEvent(new KeyboardEvent('keyup', { code }))
  dispatchEvent(new KeyboardEvent('keydown', { code: '${heading}' }))
  const card = document.querySelector('#level-up:not([hidden]) .card')
  if (card) card.click()
  document.querySelector('#treasure:not([hidden]) #continue')?.click()
})()`

const startFrameClock = `(() => {
  const frames = window.frameTimes = []
  let last
  const tick = (time) => {
    if (last) frames.push(time - last)
    last = time
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})()`

const twoFrames = `new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))`

const describeRun = `(() => {
  const { battle, phase, musicState } = window.beatwalker
  const { levelId, realmIndex, stage, outcome, level, kills, health } = battle()
  const frames = window.frameTimes.sort((a, b) => a - b)
  const frame = (share) => Math.round(frames[Math.floor((frames.length - 1) * share)] ?? 0)
  return { levelId, realm: realmIndex + 1, name: musicState.realm.name, stage, outcome, phase: phase(), level, kills, health: Math.round(health), seconds: Math.round(battle().secondsSurvived * 10) / 10, frames: frames.length, middle: frame(0.5), slow: frame(0.95) }
})()`

const mismatches = (query, run) => {
  const asked = new URLSearchParams(query)
  const level = asked.get('level')
  const realm = Number(asked.get('realm'))
  return [
    ...(run.seconds > 0 && run.frames > 0 ? [] : ['the run never advanced']),
    ...(level && level !== run.levelId ? [`asked for level ${level}, got ${run.levelId}`] : []),
    ...(asked.has('boss') && run.stage !== 'fightingBoss' ? [`the boss fight did not start (${run.stage})`] : []),
    ...(realm && realm !== run.realm ? [`asked for realm ${realm}, got ${run.realm}`] : []),
  ]
}

const play = async (page, isBossRun) => {
  await page.evaluate(startFrameClock)
  const end = Date.now() + seconds * 1000
  for (let turns = 0; Date.now() < end; turns++) {
    await page.evaluate(turn(isBossRun && (await page.evaluate(`window.beatwalker.battle().stage`)) === 'travelling' ? 'KeyW' : headings[Math.floor(turns / (secondsPerHeading * 2)) % headings.length]))
    await sleep(500)
  }
}

const checkQuery = async (query, number, { openPage, serverProblems }) => {
  const page = await openPage()
  let run
  try {
    await page.send('Storage.clearDataForOrigin', { origin, storageTypes: 'local_storage' })
    await page.send('Emulation.setDeviceMetricsOverride', playing[device])
    if (values.phone) await page.send('Emulation.setTouchEmulationEnabled', { enabled: true })
    await page.goTo(`${origin}/?${query.replace(/^\?/, '')}`)
    await enterRun(page)
    await play(page, new URLSearchParams(query).has('boss'))
    run = await page.evaluate(describeRun)
    page.problems.push(...mismatches(query, run))
  } catch (error) {
    page.problems.push(`check: ${error.message}`)
  }
  if (values.shot) {
    await page.send('Emulation.setDeviceMetricsOverride', pictured[device]).catch(() => {})
    await page.evaluate(twoFrames).catch(() => {})
    const { data } = await page.send('Page.captureScreenshot').catch(() => ({}))
    if (data) writeFileSync(shotName(number), Buffer.from(data, 'base64'))
    else page.problems.push('check: no picture could be taken')
  }
  await page.close().catch(() => {})
  return { query, run, problems: [...page.problems, ...serverProblems.splice(0)] }
}

const headline = ({ query, run, problems }) => {
  const verdict = problems.length ? `FAIL (${problems.length} errors)` : 'ok'
  if (!run) return `${verdict} ${query}: no run`
  const ended = run.outcome === 'undecided' ? '' : `, ${run.outcome}`
  return `${verdict} ${query}: ${run.name} (${run.levelId} ${run.realm}, ${run.stage}${ended}), level ${run.level}, ${run.kills} kills, health ${run.health}, ${run.seconds} game seconds, frame ${run.middle} ms (95%: ${run.slow} ms, ${run.frames} frames)`
}

await withBrowser(positionals.length * (seconds + 150) * 1000, async (tools) => {
  const results = []
  for (const [index, query] of positionals.entries()) {
    const result = await checkQuery(query, index + 1, tools)
    results.push(result)
    console.log(headline(result))
  }
  const failed = results.filter(({ problems }) => problems.length)
  const room = Math.max(0, mostLines - 1 - results.length)
  const each = failed.length ? Math.max(1, Math.floor(room / failed.length)) : 0
  const lines = failed.flatMap((result) => [`${result.query}:`, ...summarised(result.problems, each)])
  const mostProblemLines = Math.max(2, room)
  if (lines.length > mostProblemLines) lines.splice(mostProblemLines - 1, lines.length, `and more: ${failed.length} of ${results.length} failed, run fewer at once to see why`)
  lines.forEach((line) => console.log(line))
  console.log(failed.length ? `${failed.length} of ${results.length} failed` : `all ${results.length} ran clean`)
  process.exitCode = failed.length ? 1 : 0
})
