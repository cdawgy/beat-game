const root = process.argv[2] && (await import('node:path')).resolve(process.argv[2])
const { withBrowser, origin } = await import(root + '/sketches/checks/harness.mjs')
const inPage = async ({ levelId, realmIndex, frames }) => {
  const [{ createStage }, battles, { createPlayer }, mapping] = await Promise.all(['/src/scene/stage.ts', '/src/world/battle.ts', '/src/world/player.ts', '/src/world/mapOf.ts'].map((path) => import(path)))
  let state = 9
  Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 }
  const canvas = document.createElement('canvas'); const stage = createStage(canvas); const player = createPlayer()
  const battle = battles.createBattle(0, player, { levelId, realmIndex, isAtBoss: true, seed: 'BENCH1', loadout: {} })
  const { arena, realm } = mapping.mapOf(battle); const perSecond = realm.set.tempo.boss / 240
  Object.assign(player.position, { x: arena.position.x, z: arena.position.z + 8 })
  let bar = 0, elapsed = 0; const times = []
  const gl = canvas.getContext('webgl2'); const pixel = new Uint8Array(4)
  for (let i = 0; i < frames; i++) {
    bar += perSecond / 60; elapsed += 1 / 60
    player.position.x = arena.position.x + Math.sin(i / 80) * 8; player.position.z = arena.position.z + Math.cos(i / 80) * 8
    const t = performance.now()
    const events = battles.updateBattle(battle, player, bar, 1 / 60); battle.health = battle.fullHealth; battle.outcome = 'undecided'; battle.levelUpsWaiting = 0
    for (const e of battle.enemies) if (e.fullHealth > 900 && i === frames / 2) e.health = e.fullHealth * 0.45
    for (const e of battle.enemies) if (e.fullHealth > 900) e.health = Math.max(e.health, e.fullHealth * 0.4)
    stage.react(events)
    stage.render({ battle, player, barPosition: bar, intensity: 0.6, progress: 0, style: { movement: 0, fury: 0 }, elapsed, seconds: 1 / 60 })
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel)
    if (i > frames / 8) times.push(performance.now() - t)
  }
  times.sort((a, b) => a - b)
  return [0.5, 0.95].map((s) => times[Math.floor(times.length * s)].toFixed(2)).join(' / ')
}
await withBrowser(110000, async ({ openPage }) => {
  const asked = process.argv.slice(3).map((each) => each.split(':')).map(([level, realm]) => [level, Number(realm)])
  for (const [level, realm] of asked.length ? asked : [['dragonRoad', 4], ['stairwayToDawn', 2], ['stairwayToDawn', 5], ['endlessRevel', 5]]) {
    const page = await openPage(); await page.goTo(`${origin}/sketches/checks/blank.html`)
    console.log(level, realm, await page.evaluate(`(${inPage})(${JSON.stringify({ levelId: level, realmIndex: realm - 1, frames: Number(process.env.FRAMES ?? 160) })})`), 'ms', page.problems.slice(0, 3).join())
    await page.close()
  }
})
