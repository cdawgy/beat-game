export const create = <Tag extends keyof HTMLElementTagNameMap>(tag: Tag, className = '', ...children: (Node | string)[]) => {
  const element = document.createElement(tag)
  element.className = className
  element.append(...children)
  return element
}

export const createButton = (className: string, onPress: () => void, ...children: (Node | string)[]) => {
  const button = create('button', className, ...children)
  button.type = 'button'
  button.addEventListener('click', onPress)
  return button
}

export const createRune = (rune: string, className = '') => {
  const element = create('span', `m-rune ${className}`, rune)
  element.setAttribute('aria-hidden', 'true')
  return element
}

export const createCanvas = (label: string, className = '') => {
  const canvas = create('canvas', className)
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', label)
  return canvas
}

export const createPicture = (source: string, className = '') => {
  const picture = create('img', className)
  picture.src = source
  picture.alt = ''
  return picture
}

export const wrappedStep = (index: number, step: number, count: number) => (index + step + count) % count
