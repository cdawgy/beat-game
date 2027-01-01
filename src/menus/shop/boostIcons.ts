import type { UpgradeId } from '../../profile/boosts'

export type WareIcon = UpgradeId | 'resurrection'

const drawings: Record<WareIcon, string> = {
  damage: '<path class="m-fill" d="M13 17 33 7l12 12-10 20-8-8-18 24-6-6 24-18z"/><path d="M28 14l12 12M14 44l6 6"/><path d="M48 36l8 3M44 45l6 8M50 24l8-3"/>',
  health: '<path class="m-fill" d="M32 55C14 43 7 33 7 23c0-8 6-13 13-13 5 0 9 3 12 7 3-4 7-7 12-7 7 0 13 5 13 13 0 10-7 20-25 32z"/><path d="M11 30h11l4-9 7 17 4-8h16"/>',
  pickupRange: '<path class="m-fill" d="M14 10h12v24a6 6 0 0 0 12 0V10h12v24a18 18 0 0 1-36 0z"/><path d="M14 20h12M38 20h12M5 44c2 6 6 11 12 14M59 44c-2 6-6 11-12 14"/>',
  moveSpeed: '<path class="m-fill" d="M25 9h16v26l13 8c4 3 3 11-2 11H25z"/><path d="M25 47h31M23 18C17 16 9 14 4 8c0 9 4 14 10 16-4 1-7 0-9-1 3 7 10 10 18 8"/>',
  experience: '<path class="m-fill" d="M4 33c8-13 17-19 28-19s20 6 28 19c-8 12-17 18-28 18S12 45 4 33z"/><circle cx="32" cy="32" r="11"/><path class="m-fill" d="M32 26l5 6-5 7-5-7z"/><path d="M32 3v5M16 7l3 5M48 7l-3 5"/>',
  gold: '<ellipse class="m-fill" cx="39" cy="39" rx="18" ry="18"/><circle class="m-fill" cx="24" cy="25" r="19"/><circle cx="24" cy="25" r="13"/><path d="M21 17v17M21 18l8 6M21 25l8 6M48 8v10M43 13h10"/>',
  reroll: '<path class="m-fill" d="M20 18h24v32H20z"/><path d="M9 30C8 17 17 7 31 7c7 0 13 3 17 8M48 6v10H38M55 34c1 13-8 23-22 23-7 0-13-3-17-8M16 58V48h10"/><path d="M32 27l6 7-6 7-6-7z"/>',
  skip: '<path class="m-fill" d="M8 12 30 32 8 52z"/><path class="m-fill" d="M30 12 52 32 30 52z"/><path d="M56 12v40"/>',
  banish: '<path class="m-fill" d="M18 9h28v46H18z"/><path d="M32 20l7 9-7 9-7-9z"/><path d="M8 50 56 14"/>',
  slots: '<path class="m-fill" d="M14 26c0-10 7-16 18-16s18 6 18 16v28H14z"/><path d="M25 10c0-8 14-8 14 0M14 30c12 7 24 7 36 0M32 38v12M26 44h12"/>',
  resurrection: '<path class="m-fill" d="M32 58C20 50 14 40 16 30c2 5 5 7 8 8-2-12 4-22 12-30 0 8 2 12 6 17 2-2 3-4 3-7 6 9 7 21 1 30-3 5-8 8-14 10z"/><path d="M32 52c-5-5-6-11 0-18 6 7 5 13 0 18z"/>',
}

export const createWareIcon = (id: WareIcon) => {
  const holder = document.createElement('span')
  holder.className = 'm-medallion glass glass-hex'
  holder.setAttribute('aria-hidden', 'true')
  holder.innerHTML = `<svg viewBox="0 0 64 64">${drawings[id]}</svg>`
  return holder
}
