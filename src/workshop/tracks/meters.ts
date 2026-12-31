import { element } from '../shared/dom'
import type { Workbench } from './contract'

const spectrumBars = 64
const beatsPerBar = 4
const stillMilliseconds = 150

export const createMeters = (workbench: Workbench, onFrame: () => void) => {
  const { analyser } = workbench
  const level = element('meter', { min: 0, max: 1, low: 0.5, high: 0.8, optimum: 0.3, value: 0, 'aria-label': 'Level' })
  const spectrum = element('canvas', { className: 'spectrum', width: 640, height: 120, 'aria-label': 'Spectrum' })
  const beats = Array.from({ length: beatsPerBar }, () => element('span'))
  const position = element('output', { className: 'position' })
  const waves = new Float32Array(analyser.fftSize)
  const frequencies = new Uint8Array(analyser.frequencyBinCount)
  const paint = spectrum.getContext('2d')!
  let lastBar = 0
  let movedAt = 0

  const drawSpectrum = () => {
    analyser.getByteFrequencyData(frequencies)
    paint.clearRect(0, 0, spectrum.width, spectrum.height)
    paint.fillStyle = '#7fe4ff'
    const width = spectrum.width / spectrumBars
    for (let bar = 0; bar < spectrumBars; bar++) {
      const bin = Math.floor(frequencies.length ** (bar / spectrumBars))
      const height = (frequencies[bin] / 255) * spectrum.height
      paint.fillRect(bar * width, spectrum.height - height, width - 2, height)
    }
  }

  const draw = () => {
    requestAnimationFrame(draw)
    analyser.getFloatTimeDomainData(waves)
    level.value = Math.min(1, Math.sqrt(waves.reduce((sum, value) => sum + value * value, 0) / waves.length) * 3)
    drawSpectrum()
    const bar = workbench.barPosition()
    if (bar !== lastBar) movedAt = performance.now()
    lastBar = bar
    const beat = performance.now() - movedAt < stillMilliseconds ? Math.floor((bar % 1) * beatsPerBar) : -1
    beats.forEach((light, index) => light.classList.toggle('lit', index === beat))
    position.textContent = `Bar ${Math.floor(bar)} ${workbench.sectionName()}`
    onFrame()
  }
  requestAnimationFrame(draw)

  return element('div', { className: 'meters' }, [
    element('div', { className: 'beat' }, [...beats, position]),
    element('label', { className: 'level' }, ['Level', level]),
    spectrum,
  ])
}
