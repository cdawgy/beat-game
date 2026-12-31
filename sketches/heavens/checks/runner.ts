import { play, seeds, toward, targetOf, mapOf, roomAt, sealedMapOf, type Sim } from './sim'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { reachableFrom, cellUnder } from 'SRC/world/routes'
export const main = ([from = '0', to = '40', hero = 'wanderer']: string[]) => {
  let slowest = 0, bad = 0, hanging = 0, dead = 0, falls = 0, arrivedLate = 0, crowd = 0; const wrong: string[] = [], share: number[] = []
  for (const [n, seed] of seeds.slice(+from, +to).entries()) for (const style of ['straight', 'aroundCorners']) {
    let island = -1, wander = { x: 0, z: 0 }, field: any
    const steer = (sim: Sim) => {
      const { battle, player } = sim, target = targetOf(sim), map = mapOf(battle), climb = battle.climb
      if (!target) {
        field = null
        if (battle.quest.isComplete) return { x: 0, z: 0 }
        const plan = map.climb!, island = plan.islands[climb.island]
        if (Math.random() < 0.02 || Math.hypot(wander.x - player.position.x, wander.z - player.position.z) < 2) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 32; wander = { x: island.centre.x + Math.sin(a) * r, z: island.centre.z + Math.cos(a) * r } }
        return toward(player.position, wander)
      }
      if (style === 'straight') return toward(player.position, target)
      if (!field || field.goal.x !== target.x) field = createFlowField(sealedMapOf(battle), target, 290)
      const { x, z } = headingToGoal(field, player.position); return { x, z }
    }
    const sim = play(seed, n + 500, steer, { hero, seconds: 178, watch: (s) => { if (s.events.groundFell && s.events.groundFell % 8 === 1) crowd += s.battle.enemies.length } })
    slowest = Math.max(slowest, sim.slowest); bad += sim.spawnedBadly; hanging += sim.leftHanging; dead += sim.waves.reduce((s, w) => s + w.dead, 0); falls += sim.falls.length
    if (sim.falls.length) wrong.push(`${seed} ${style} ${sim.falls.map((f) => `${f.wave} (${f.from.x.toFixed(0)},${f.from.z.toFixed(0)})`)}`)
  }
  console.log({ hero, falls, wrong: wrong.slice(0, 8), slowest, spawnedOnDoomed: bad, leftHanging: hanging, deadInWaves: dead, enemiesAliveAtDrop: crowd })
}
