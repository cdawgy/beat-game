type SessionNavigator = Navigator & { audioSession?: { type: string } }

const wakingGestures = ['pointerdown', 'touchend', 'keydown'] as const

export const playEvenWhenSilenced = () => {
  const { audioSession } = navigator as SessionNavigator
  if (audioSession) audioSession.type = 'playback'
}

export const wakeOnTouch = (audio: AudioContext) => {
  const wake = () => {
    if (audio.state !== 'running' && audio.state !== 'closed' && !document.hidden) void audio.resume()
  }
  wake()
  wakingGestures.forEach((gesture) => addEventListener(gesture, wake, { capture: true, passive: true }))
}
