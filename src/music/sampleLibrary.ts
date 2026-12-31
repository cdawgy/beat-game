import { loadBuffer, samples, type SampleMap } from '@strudel/web'

const address = `${import.meta.env.BASE_URL}samples/`
const takeCounts = new Map<string, number>()

export const takesOf = (sound: string) => takeCounts.get(sound) ?? 1

const fetchSampleMap = async (): Promise<SampleMap> => {
  const response = await fetch(`${address}strudel.json`)
  if (!response.ok) throw new Error(`The sample list could not be loaded (${response.status})`)
  return response.json()
}

export const loadSampleLibrary = async (audio: BaseAudioContext) => {
  const map = await fetchSampleMap()
  await samples(map, address)
  for (const [name, recordings] of Object.entries(map)) if (Array.isArray(recordings)) takeCounts.set(name, recordings.length)
  await Promise.all(Object.values(map).flatMap((recordings) => Object.values(recordings)).map((path) => loadBuffer(address + path, audio)))
}
