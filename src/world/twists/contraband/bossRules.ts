import type { BossKind } from '../../../bosses/bossList'

export type BossRules = { healSharePerPocketed?: number }

const bossRules: Partial<Record<BossKind, BossRules>> = {
  theCollector: { healSharePerPocketed: 0.005 },
}

export const rulesOfBoss = (boss: BossKind): BossRules => bossRules[boss] ?? {}
