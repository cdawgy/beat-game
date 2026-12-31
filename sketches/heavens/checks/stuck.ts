import { play, seeds, toward, targetOf, mapOf, roomAt, sealedMapOf } from './sim'
export const main = () => {
  for (const n of [0, 8, 27, 28, 36]) {
    let wander = { x: 0, z: 0 }; const trail: string[] = []; let k = 0
    const sim = play(seeds[n], (n % 20) + 500, (sim) => {
      const { battle, player } = sim, target = targetOf(sim), map = mapOf(battle), climb = battle.climb
      if (target) { if (k++ % 20 === 0 && (climb.wavesFallen >= 0)) trail.push(`${climb.island}${climb.phase[0]}${climb.phaseShare.toFixed(2)}(${player.position.x.toFixed(1)},${player.position.z.toFixed(1)})r${roomAt(map, player.position).toFixed(1)}`); return toward(player.position, target) }
      if (battle.quest.isComplete) return { x: 0, z: 0 }
      const island = map.climb!.islands[climb.island]
      if (Math.random() < 0.02 || Math.hypot(wander.x - player.position.x, wander.z - player.position.z) < 2) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 32; wander = { x: island.centre.x + Math.sin(a) * r, z: island.centre.z + Math.cos(a) * r } }
      return toward(player.position, wander)
    }, { seconds: 178, watch: (s) => !!s.events.playerFell })
    if (!sim.falls.length) { console.log(n, 'no fall'); continue }
    const map = sealedMapOf(sim.battle), f = sim.falls[0]
    console.log(n, 'wave', f.wave, 'from', f.from, 'centres', map.climb!.islands.map((i) => `${i.centre.x.toFixed(0)},${i.centre.z.toFixed(0)}`).join(' '), 'near', map.obstacles.filter((o) => Math.hypot(o.position.x - f.from.x, o.position.z - f.from.z) < 5).map((o) => [o.radius, o.position.x - f.from.x, o.position.z - f.from.z]))
    console.log(trail.slice(-22).join(' '))
  }
}
