export type Settings = {
  masterVolume: number
  musicVolume: number
  weaponVolume: number
  effectsVolume: number
  screenShake: number
  flashStrength: number
  reducedMotion: boolean
  showTimer: boolean
}

const quieterThanMusic = 0.6

const systemPrefersReducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

export const defaultSettings = (): Settings => ({
  masterVolume: 1,
  musicVolume: 1,
  weaponVolume: quieterThanMusic,
  effectsVolume: quieterThanMusic,
  screenShake: 1,
  flashStrength: 1,
  reducedMotion: systemPrefersReducedMotion(),
  showTimer: true,
})

export const letMusicLead = (settings: Settings): Settings => ({
  ...settings,
  weaponVolume: Math.min(settings.weaponVolume, quieterThanMusic),
  effectsVolume: Math.min(settings.effectsVolume, quieterThanMusic),
})
