type Children = (Node | string)[]

export const element = <Tag extends keyof HTMLElementTagNameMap>(tag: Tag, properties: Partial<HTMLElementTagNameMap[Tag]> & Record<string, unknown> = {}, children: Children = []) => {
  const made = document.createElement(tag)
  for (const [key, value] of Object.entries(properties)) {
    if (key in made && key !== 'list') Object.assign(made, { [key]: value })
    else made.setAttribute(key, String(value))
  }
  made.append(...children)
  return made
}

export const button = (label: string, onClick: () => void, className = '') =>
  element('button', { type: 'button', textContent: label, className, onclick: onClick })

export const checkbox = (label: string, isChecked: boolean, onChange: (isChecked: boolean) => void) => {
  const box = element('input', { type: 'checkbox', checked: isChecked })
  box.onchange = () => onChange(box.checked)
  return element('label', { className: 'check' }, [box, label])
}

export const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement || (target instanceof HTMLInputElement && target.type !== 'checkbox')
