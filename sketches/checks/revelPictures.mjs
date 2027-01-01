import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { origin, sleep, summarised, until, withBrowser } from './harness.mjs'

const [folder, only = '12345', size = 'desktop'] = process.argv.slice(2)
const sizes = { desktop: { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false }, phone: { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } }

const scenes = [
  { realm: 1, name: 'lantern-market-in-the-light', follow: `at(objective.lantern, 3, 3)`, ready: `objective.isInLight && twist.clock.bar === 5` },
  { realm: 1, name: 'lantern-market-crown-falls', follow: `at(objective.lantern, 3, 3)`, ready: `twist.isHushed && clockShare() > 0.45` },
  { realm: 2, name: 'silver-lawn-half-lit', follow: `lit() < 0.5 ? at(dark(), 0, 0) : 0`, ready: `lit() >= 0.5` },
  { realm: 2, name: 'silver-lawn-finished', follow: `dark() ? at(dark(), 0, 0) : 0`, ready: `objective.isFinished` },
  { realm: 3, name: 'hedge-masque-guests-dance', follow: `at(objective.place, 1, 1)`, ready: `twist.clock.bar === 4` },
  { realm: 3, name: 'hedge-masque-one-still-moves', follow: `at(objective.place, 1, 1)`, ready: `twist.isHushed && clockShare() > 0.5` },
  { realm: 4, name: 'endless-table-lid-shut', follow: `at(objective.waiter.position, 2.5, 5)`, ready: `twist.clock.bar === 4` },
  { realm: 4, name: 'endless-table-lid-off', follow: `at(objective.waiter.position, 2.5, 5)`, ready: `twist.isHushed && clockShare() > 0.4` },
  { realm: 5, name: 'queens-court-she-plays', follow: `at(objective.place, 0, 0.5)`, ready: `objective.keys.some((key) => key.isGlowing) && objective.notesPlayed === 2` },
  { realm: 5, name: 'queens-court-your-turn', follow: `at(objective.isKnown && objective.answered < 2 ? objective.keys[objective.tune[objective.answered]].position : objective.place, 0, 0.4)`, ready: `objective.answered === 2` },
]

const click = (page, selector, what) =>
  until(() => page.evaluate(`(() => { const button = document.querySelector('${selector}'); if (!button || !button.offsetParent || button.getAttribute('aria-disabled') === 'true') return false; button.click(); return true })()`), what)

const enter = async (page, realm) => {
  await page.goTo(`${origin}/?level=endlessRevel&realm=${realm}&seed=REVEL2`)
  await until(() => page.evaluate(`!!document.querySelector('.menus')?.dataset.screen`), 'the menus')
  await page.evaluate(`document.querySelector('.m-guide:not([hidden]) .m-back')?.click()`)
  await click(page, '.menus .m-play', 'Play')
  await until(() => page.evaluate(`document.querySelector('.menus').dataset.screen === 'heroes'`), 'heroes')
  await click(page, '.menus section:not([hidden]) .m-forward', 'Next')
  await until(() => page.evaluate(`document.querySelector('.menus').dataset.screen === 'levels'`), 'levels')
  await click(page, '.menus section:not([hidden]) .m-forward', 'Begin')
  await until(() => page.evaluate(`window.beatwalker && window.beatwalker.phase() !== 'waiting'`), 'the run')
  await page.evaluate(`(() => {
    const { music, battle } = window.beatwalker
    const from = music.barPosition(), since = battle().secondsSurvived
    music.barPosition = () => from + (battle().secondsSurvived - since) * 0.52
  })()`)
}

const follow = ({ follow, ready }) => `(() => {
  clearInterval(window.director)
  window.isReady = false
  const { battle, player } = window.beatwalker
  window.director = setInterval(() => {
    document.querySelector('#level-up:not([hidden]) .card')?.click()
    document.querySelector('#treasure:not([hidden]) #continue')?.click()
    const { twist } = battle()
    battle().health = battle().fullHealth
    if (battle().outcome === 'defeated') battle().outcome = 'undecided'
    const objective = twist?.objective
    if (!objective || window.isReady) return
    const at = (point, x, z) => Object.assign(player.position, { x: point.x + x, z: point.z + z })
    const dark = () => objective.tiles.find((tile) => !tile.isLit)?.position
    const lit = () => objective.tiles.filter((tile) => tile.isLit).length / objective.tiles.length
    const clockShare = () => twist.clock.time - Math.floor(twist.clock.time)
    ${follow}
    window.isReady = Boolean(${ready})
  }, 30)
})()`

await withBrowser(560000, async ({ openPage, serverProblems }) => {
  for (const realm of [...only].map(Number)) {
    const page = await openPage()
    try {
      await page.send('Emulation.setDeviceMetricsOverride', { ...sizes[size], deviceScaleFactor: 0.4 })
      if (size === 'phone') await page.send('Emulation.setTouchEmulationEnabled', { enabled: true })
      await enter(page, realm)
      for (const scene of scenes.filter((each) => each.realm === realm)) {
        await page.evaluate(follow(scene))
        await until(() => page.evaluate('window.isReady'), scene.name, 100000)
        await page.evaluate(`window.beatwalker.battle().enemies.length`)
        await page.send('Emulation.setDeviceMetricsOverride', sizes[size])
        await page.evaluate(`new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))`)
        const { data } = await page.send('Page.captureScreenshot')
        writeFileSync(join(folder, `${scene.name}${size === 'phone' ? '-phone' : ''}.png`), Buffer.from(data, 'base64'))
        console.log(scene.name, await page.evaluate(`[document.getElementById('quest-objective').textContent, document.getElementById('quest-tally').textContent, document.getElementById('quest-hint').textContent].join(' | ')`))
        await page.send('Emulation.setDeviceMetricsOverride', { ...sizes[size], deviceScaleFactor: 0.4 })
      }
    } catch (error) {
      page.problems.push(`check: ${error.message}`)
    }
    summarised([...page.problems, ...serverProblems.splice(0)], 8).forEach((line) => console.log(`realm ${realm} ${line}`))
    await page.close().catch(() => {})
    await sleep(100)
  }
})
