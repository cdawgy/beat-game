export const heroFall = { outOfViewAt: 0.3, backInViewAt: 0.5, seconds: 0.7, dropsFrom: 11 }

const plunge = 90

export const heightWhileFalling = (sinceFell: number) => {
  if (sinceFell < heroFall.outOfViewAt) return -plunge * sinceFell * sinceFell
  if (sinceFell >= heroFall.seconds) return 0
  const left = (heroFall.seconds - sinceFell) / (heroFall.seconds - heroFall.backInViewAt)
  return heroFall.dropsFrom * (1 - (1 - left) ** 2)
}
