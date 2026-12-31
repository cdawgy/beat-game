export type Random = () => number

const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const seedLength = 6
const longestSeed = 24

const hashText = (text: string) => {
  let hash = 2166136261
  for (let index = 0; index < text.length; index++) hash = Math.imul(hash ^ text.charCodeAt(index), 16777619)
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507)
  return (hash ^ (hash >>> 13)) >>> 0
}

export const createRandom = (seed: string): Random => {
  let state = hashText(seed)
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

export const inventSeed = () => Array.from({ length: seedLength }, () => letters[Math.floor(Math.random() * letters.length)]).join('')

export const tidySeed = (text: string) => text.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, longestSeed)
