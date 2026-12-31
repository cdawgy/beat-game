import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { roomAt, mapOf } from 'SRC/world/mapOf'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { seedRandom, toward, still } from './sim'
export const main = ([from = '0', to = '6', freed = '']: string[]) => {
  for (let n = +from; n < +to; n++) {
    seedRandom(n + 1)
    const player = createPlayer(), battle: any = createBattle(0, player, { levelId: 'stairwayToDawn', realmIndex: 2, isAtBoss: false, seed: `ORIN${n}`, hero: freed ? 'orin' : 'wanderer', heroesFreed: freed ? ['orin'] : [] } as any)
    const { islands, slab } = mapOf(battle).climb!, seen: string[] = []
    let bar = 0
    for (let t = 0; bar < 72; t += 1 / 20) {
      bar += (146 / 240) / 20
      const { island, phase } = battle.climb
      const goal = island === 0 ? (phase === 'holding' ? null : islands[1].centre) : seen.some((s) => s.startsWith('carried')) ? null : slab!.centre
      movePlayer(player, battle, goal ? toward(player.position, goal) : still(), 1 / 20)
      const e = updateBattle(battle, player, bar, 1 / 20)
      const note = (name: string) => seen.push(`${name}@${bar.toFixed(1)} wave ${battle.climb.wavesFallen} room ${roomAt(mapOf(battle), player.position).toFixed(1)}`)
      if (e.playerFell) note('fell'); if (e.wallBroken) note('slab opens'); if (e.heroFreed) note(`freed ${e.heroFreed}`); if (e.carriedOff) note('carried')
      battle.health = battle.fullHealth; battle.outcome = 'undecided'
      while (hasChestWaiting(battle)) openEnhancement(battle)
      while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
    }
    console.log(`ORIN${n}`, 'slab room', roomAt(mapOf(battle), slab!.centre).toFixed(1), 'still', battle.barsStill.toFixed(1), seen.join(' | '))
  }
}
