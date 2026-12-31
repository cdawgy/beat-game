const usualMilliseconds = 250

export const createSettlingGuard = (settlingMilliseconds = usualMilliseconds) => {
  let openedAt = 0
  return {
    restart() {
      openedAt = performance.now()
    },
    isSettling: () => performance.now() - openedAt < settlingMilliseconds,
  }
}

export const isPressKey = (event: KeyboardEvent) => event.key === 'Enter' || event.key === ' '
