import type { BoostId } from '../../profile/boosts'

const drawings: Record<BoostId, string> = {
  damage: '<path class="m-fill" d="M13 17 33 7l12 12-10 20-8-8-18 24-6-6 24-18z"/><path d="M28 14l12 12M14 44l6 6"/><path d="M48 36l8 3M44 45l6 8M50 24l8-3"/>',
  health: '<path class="m-fill" d="M32 55C14 43 7 33 7 23c0-8 6-13 13-13 5 0 9 3 12 7 3-4 7-7 12-7 7 0 13 5 13 13 0 10-7 20-25 32z"/><path d="M11 30h11l4-9 7 17 4-8h16"/>',
  pickupRange: '<path class="m-fill" d="M14 10h12v24a6 6 0 0 0 12 0V10h12v24a18 18 0 0 1-36 0z"/><path d="M14 20h12M38 20h12M5 44c2 6 6 11 12 14M59 44c-2 6-6 11-12 14"/>',
  moveSpeed: '<path class="m-fill" d="M25 9h16v26l13 8c4 3 3 11-2 11H25z"/><path d="M25 47h31M23 18C17 16 9 14 4 8c0 9 4 14 10 16-4 1-7 0-9-1 3 7 10 10 18 8"/>',
  experience: '<path class="m-fill" d="M4 33c8-13 17-19 28-19s20 6 28 19c-8 12-17 18-28 18S12 45 4 33z"/><circle cx="32" cy="32" r="11"/><path class="m-fill" d="M32 26l5 6-5 7-5-7z"/><path d="M32 3v5M16 7l3 5M48 7l-3 5"/>',
  gold: '<ellipse class="m-fill" cx="39" cy="39" rx="18" ry="18"/><circle class="m-fill" cx="24" cy="25" r="19"/><circle cx="24" cy="25" r="13"/><path d="M21 17v17M21 18l8 6M21 25l8 6M48 8v10M43 13h10"/>',
}

export const createBoostIcon = (id: BoostId) => {
  const holder = document.createElement('span')
  holder.className = 'm-medallion glass glass-hex'
  holder.setAttribute('aria-hidden', 'true')
  holder.innerHTML = `<svg viewBox="0 0 64 64">${drawings[id]}</svg>`
  return holder
}
