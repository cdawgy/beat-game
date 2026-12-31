import './style.css'
import { showError } from './shared/errorBanner'

const view = new URLSearchParams(location.search).get('view')

const start = async () => {
  if (view === 'tracks') (await import('./tracks/tracksApp')).startTracks()
  else (await import('./shell')).startShell()
}

start().catch((error: Error) => showError(`The workshop could not start: ${error.message}. It reloads when the file is fixed.`))
