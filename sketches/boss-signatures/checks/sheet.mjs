import { writeFileSync } from 'node:fs'
import { withBrowser, origin } from '../../checks/harness.mjs'
const [out, levelId, realm, plan, ...rest] = process.argv.slice(2)
const options = Object.fromEntries(rest.map((each) => each.split('=')))
const inPage = async ({ levelId, realmIndex, plan, options }) => {
  const [{ createStage }, battles, { createPlayer }, { livingBosses }, { bosses }, mapping, settings] = await Promise.all(['/src/scene/stage.ts', '/src/world/battle.ts', '/src/world/player.ts', '/src/world/creatures.ts', '/src/bosses/bossList.ts', '/src/world/mapOf.ts', '/src/profile/profile.ts'].map((path) => import(path)))
  let state = Number(options.seed ?? 5)
  Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 }
  const width = Number(options.w ?? 520), height = Number(options.h ?? 400)
  Object.defineProperty(window, 'innerWidth', { value: width }); Object.defineProperty(window, 'innerHeight', { value: height }); Object.defineProperty(window, 'devicePixelRatio', { value: 1 })
  const canvas = document.createElement('canvas')
  const stage = createStage(canvas)
  if (options.calm) settings.changeSettings?.({ reducedMotion: true })
  const player = createPlayer()
  let bar = 0
  const battle = battles.createBattle(0, player, { levelId, realmIndex, isAtBoss: true, seed: 'SHEETS', loadout: {} })
  const perSecond = mapping.mapOf(battle).realm.set.tempo.boss / 240
  const { arena } = mapping.mapOf(battle)
  let elapsed = 0
  const step = (seconds, draws, walk) => {
    bar += seconds * perSecond; elapsed += seconds
    if (walk) { player.position.x += walk.x * seconds; player.position.z += walk.z * seconds }
    const events = battles.updateBattle(battle, player, bar, seconds)
    battle.health = battle.fullHealth; battle.outcome = 'undecided'; battle.pickups = []
    battle.enemies = battle.enemies.filter((e) => e.kind in bosses)
    stage.react(events)
    if (draws) stage.render({ battle, player, barPosition: bar, intensity: 0.6, progress: 0, style: { movement: 0, fury: 0 }, elapsed, seconds })
    return events
  }
  const place = (away, aside = 0) => { const boss = livingBosses(battle)[0]; const at = boss?.position ?? arena.position; player.position.x = at.x + aside; player.position.z = at.z + away }
  player.position.x = arena.position.x; player.position.z = arena.position.z + 12
  for (let i = 0; i < 10; i++) step(0.03, true)
  const away = Number(options.away ?? 6)
  const shots = []
  const shoot = (label) => { shots.push({ label, url: canvas.toDataURL('image/jpeg', 0.85) }) }
  if (options.broken) { for (const boss of livingBosses(battle)) boss.health = boss.fullHealth * 0.45 }
  const turnWatch = plan === 'turn'
  const offsets = (options.at ?? '0.1,0.5,0.9,h0-0.05,h0,h0+0.06,h1-0.05,h1,h1+0.1,hl,hl+0.15,hl+0.4').split(',')
  const frame = 1 / 30
  const settleAt = (boss) => { if (options.still !== 'no') { const d = Math.hypot(arena.position.x - boss.position.x, arena.position.z - boss.position.z); if (d > 8 && (!boss.attack || bar - boss.attack.startBar > 1.95)) { boss.position.x = arena.position.x; boss.position.z = arena.position.z - 3; const twin = livingBosses(battle)[1]; if (twin) { twin.position.x = arena.position.x - 9; twin.position.z = arena.position.z + 2 } } } }
  let found = null
  for (let i = 0; i < 6000 && !found; i++) {
    const boss = livingBosses(battle)[0]
    settleAt(boss)
    if (!boss.attack || bar - boss.attack.startBar > 1.99) place(away, Number(options.aside ?? 0))
    step(frame, false)
    if (turnWatch) { if (boss.turnedAtBar !== undefined) found = boss }
    else if (boss.attack?.move === plan && bar - boss.attack.startBar < 0.5 && (!options.broken || boss.hasBroken)) found = boss
  }
  if (!found) return { error: 'never saw ' + plan + ' ' + livingBosses(battle).map((b) => b.attack?.move + ' ' + b.turnedAtBar) }
  const boss = found
  const start = turnWatch ? boss.turnedAtBar : boss.attack.startBar
  for (let i = 0; i < 14; i++) stage.render({ battle, player, barPosition: bar, intensity: 0.6, progress: 0, style: { movement: 0, fury: 0 }, elapsed, seconds: 0.15 })
  const steps = battle.rhythms.boss
  const when = (text) => { const m = /^h(\d|l)([+-][\d.]+)?$/.exec(text); return m ? start + 1 + steps[m[1] === 'l' ? steps.length - 1 : Math.min(steps.length - 1, Number(m[1]))] / 16 + Number(m[2] ?? 0) + 0.004 : start + Number(text) }
  const walk = options.walk ? { x: Number(options.walk.split(':')[0]), z: Number(options.walk.split(':')[1]) } : null
  for (const text of offsets) {
    const goal = when(text)
    if (options.stay === 'far' && goal > start + 0.95) { }
    while (bar < goal) step(Math.min(1 / 60, Math.max(0.0005, (goal - bar) / perSecond)), true, walk)
    shoot(text)
  }
  const columns = Number(options.columns ?? 4), rows = Math.ceil(shots.length / columns)
  const sheet = document.createElement('canvas'); sheet.width = columns * width; sheet.height = rows * height
  const pen = sheet.getContext('2d')
  for (let i = 0; i < shots.length; i++) {
    const image = new Image(); image.src = shots[i].url; await image.decode()
    pen.drawImage(image, (i % columns) * width, Math.floor(i / columns) * height)
    pen.fillStyle = '#000a'; pen.fillRect((i % columns) * width, Math.floor(i / columns) * height, 110, 22); pen.fillStyle = '#fff'; pen.font = '15px sans-serif'; pen.fillText(shots[i].label, (i % columns) * width + 6, Math.floor(i / columns) * height + 16)
  }
  return { sheet: sheet.toDataURL('image/jpeg', 0.88).split(',')[1], steps, hero: player.position, boss: boss.position }
}
await withBrowser(110000, async ({ openPage, serverProblems }) => {
  const page = await openPage()
  await page.goTo(`${origin}/sketches/checks/blank.html`)
  for (const [index, each] of plan.split(',').entries()) {
    const result = await page.evaluate(`(${inPage})(${JSON.stringify({ levelId, realmIndex: Number(realm) - 1, plan: each, options })})`)
    if (result.error) { console.log(result.error); continue }
    const name = plan.includes(',') ? out.replace('.jpg', `-${each}.jpg`) : out
    writeFileSync(name, Buffer.from(result.sheet, 'base64')); console.log(name, JSON.stringify(result.steps))
  }
  console.log([...page.problems, ...serverProblems].slice(0, 6).join('\n'))
})
