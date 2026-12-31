const pressable = 'button, a, input'

export const listenForSounds = (root: HTMLElement, playHover?: () => void, playSelect?: () => void) => {
  let lastHovered: Element | null = null
  const controlOf = (target: EventTarget | null) => (target as Element | null)?.closest?.(pressable) ?? null
  const hover = (control: Element | null) => {
    if (control === lastHovered) return
    lastHovered = control
    if (control) playHover?.()
  }
  root.addEventListener('pointerover', (event) => hover(controlOf(event.target)))
  root.addEventListener('focusin', (event) => {
    const control = controlOf(event.target)
    if (control?.matches(':focus-visible')) hover(control)
  })
  root.addEventListener('click', (event) => {
    if (controlOf(event.target)) playSelect?.()
  })
}
