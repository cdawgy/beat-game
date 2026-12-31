const prefix = 'workshop.'

export const readStored = <Value>(key: string, fallback: Value): Value => {
  const text = sessionStorage.getItem(prefix + key)
  return text === null ? fallback : (JSON.parse(text) as Value)
}

export const store = (key: string, value: unknown) => sessionStorage.setItem(prefix + key, JSON.stringify(value))

export const rememberAddress = (key: string, value: string) => {
  const address = new URL(location.href)
  address.searchParams.set(key, value)
  history.replaceState(null, '', address)
}
