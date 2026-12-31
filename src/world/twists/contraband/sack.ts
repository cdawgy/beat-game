export const sackSize = 20
export const fullSackPays = 2
export const songsPerHorn = 4
export const leastLoad = { realm: 4, boss: 6 }

export const paceWith = (sack: number) => 1 - 0.0125 * sack
export const damageWith = (sack: number) => 1 + 0.01 * sack
export const crowdWith = (sack: number) => 1 + 0.02 * sack
