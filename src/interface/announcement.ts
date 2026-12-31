import { elementById } from './elements'

export const createAnnouncement = () => {
  const banner = elementById('announcement')
  const title = elementById('announcement-title')
  const subtitle = elementById('announcement-subtitle')

  return {
    announce(heading: string, detail: string) {
      banner.classList.remove('showing')
      title.textContent = heading
      subtitle.textContent = detail
      void banner.offsetWidth
      banner.classList.add('showing')
    },
    clear() {
      banner.classList.remove('showing')
    },
  }
}
