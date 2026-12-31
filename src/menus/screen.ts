export type Screen = 'main' | 'guide' | 'heroes' | 'levels' | 'codex' | 'bestiary' | 'shop' | 'settings' | 'credits'

export type MenuScreen = {
  element: HTMLElement
  open: () => void
  close: () => void
  handleKey?: (event: KeyboardEvent) => boolean
}
