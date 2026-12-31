export const onChange = <T>(apply: (value: T) => void) => {
  let previous: T | undefined
  return (value: T) => {
    if (value === previous) return
    previous = value
    apply(value)
  }
}

export const writeText = (element: HTMLElement) => onChange((text: string) => (element.textContent = text))

export const fillBar = (element: HTMLElement) => onChange((share: number) => (element.style.transform = `scaleX(${share})`))

export const toShare = (amount: number) => Math.round(Math.min(1, Math.max(0, amount)) * 1000) / 1000
