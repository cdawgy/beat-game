const tiers = [
  { below: 3, colour: '#a9e6ff', size: 0.75 },
  { below: 8, colour: '#3f9bff', size: 1 },
  { below: 20, colour: '#3dff7a', size: 1.15 },
  { below: 45, colour: '#ffd23f', size: 1.35 },
  { below: 110, colour: '#c05bff', size: 1.6 },
  { below: Infinity, colour: '#ff6bd6', size: 2 },
]

export const gemTiers = tiers
export const gemTierOf = (value: number) => tiers.find((tier) => value < tier.below)!
