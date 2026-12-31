import { button, element } from './dom'

const message = element('pre')
const banner = element('div', { className: 'error-banner', role: 'alert', hidden: true }, [message])
banner.append(button('Dismiss', () => (banner.hidden = true)))

export const showError = (text: string) => {
  message.textContent = text
  if (!banner.isConnected) document.body.append(banner)
  banner.hidden = false
}

export const clearError = () => (banner.hidden = true)

let lastFailure = ''
const originalError = console.error.bind(console)
console.error = (...parts: unknown[]) => {
  lastFailure = parts.map((part) => (part instanceof Error ? part.message : String(part))).join(' ')
  originalError(...parts)
}

export const latestFailure = () => lastFailure

import.meta.hot?.on('workshop:broken', ({ message }) => showError(`A changed file has an error. The last good version is still shown.\n\n${message}`))
import.meta.hot?.on('vite:beforeUpdate', clearError)
import.meta.hot?.on('vite:error', ({ err }) => {
  showError(err.message)
  setTimeout(() => document.querySelector('vite-error-overlay')?.remove())
})
