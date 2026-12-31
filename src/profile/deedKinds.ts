import type { BossKind } from '../bosses/bossList'
import { everyLevel } from '../world/levels'
import type { RealmId } from '../world/realms'
import type { Profile } from './profile'

export type Deed = { description: string; isDone: (profile: Profile) => boolean }

const secondsPerMinute = 60
const sumOf = (counts: number[]) => counts.reduce((sum, count) => sum + count, 0)
const slainWhere = ({ slain }: Profile, isCounted: (creature: string) => boolean) => sumOf(Object.entries(slain).filter(([creature]) => isCounted(creature)).map(([, count]) => count))
const records = ({ levelRecords }: Profile) => everyLevel.flatMap(({ id }) => levelRecords[id] ?? [])
const realmsReached = ({ levelRecords }: Profile) => everyLevel.flatMap(({ id, realms }) => realms.filter((_, index) => index <= (levelRecords[id]?.furthestRealm ?? -1)))

export const reach = (realm: RealmId, name: string): Deed => ({ description: `Reach ${name}.`, isDone: (profile) => realmsReached(profile).some(({ id }) => id === realm) })
export const slayInRealm = (count: number, realm: RealmId, name: string): Deed => ({ description: `Slay ${count} enemies on ${name} in all.`, isDone: (profile) => slainWhere(profile, (creature) => creature.startsWith(`${realm}.`)) >= count })
export const slayBoss = (boss: BossKind, name: string): Deed => ({ description: `Slay ${name}.`, isDone: ({ slain }) => (slain[boss] ?? 0) > 0 })
export const survive = (minutes: number): Deed => ({ description: `Survive ${minutes} minutes in one run.`, isDone: (profile) => records(profile).some(({ longestRunSeconds }) => longestRunSeconds >= minutes * secondsPerMinute) })
export const evolve = (count: number): Deed => ({ description: count === 1 ? 'Discover an evolution.' : `Discover ${count} evolutions.`, isDone: ({ evolutionsDiscovered }) => evolutionsDiscovered.length >= count })
export const finishRuns = (count: number): Deed => ({ description: count === 1 ? 'Finish a run.' : `Finish ${count} runs.`, isDone: ({ runs }) => runs >= count })
export const fall = (count: number): Deed => ({ description: `Fall in ${count} runs.`, isDone: (profile) => profile.runs - sumOf(records(profile).map(({ wins }) => wins)) >= count })
export const achieve = (feat: string, description: string): Deed => ({ description, isDone: ({ feats }) => feats.includes(feat) })
export const earnGold = (count: number): Deed => ({ description: `Earn ${count} gold in all.`, isDone: ({ goldEarned }) => goldEarned >= count })
