/**
 * Tiny text splitter — no plugin needed.
 * Each unit is wrapped in an overflow-hidden mask so it can slide in
 * from behind its own baseline (the classic editorial reveal).
 */

const MASK = 'split-mask'
const UNIT = 'split-unit'

function makeUnit(text) {
  const mask = document.createElement('span')
  mask.className = MASK
  const unit = document.createElement('span')
  unit.className = UNIT
  unit.textContent = text
  mask.appendChild(unit)
  return { mask, unit }
}

/** Split into characters. Returns the array of animatable char elements. */
export function splitChars(el) {
  if (!el || el.dataset.split === 'chars') {
    return Array.from(el?.querySelectorAll(`.${UNIT}`) || [])
  }
  const source = el.textContent
  el.textContent = ''
  const chars = []
  for (const ch of source) {
    const { mask, unit } = makeUnit(ch === ' ' ? ' ' : ch)
    if (ch === ' ') mask.classList.add('is-space')
    el.appendChild(mask)
    chars.push(unit)
  }
  el.dataset.split = 'chars'
  return chars
}

/** Split into words (keeps natural wrapping). Returns word elements. */
export function splitWords(el) {
  if (!el || el.dataset.split === 'words') {
    return Array.from(el?.querySelectorAll(`.${UNIT}`) || [])
  }
  const source = el.textContent.trim()
  el.textContent = ''
  const words = []
  source.split(/\s+/).forEach((word, i, arr) => {
    const { mask, unit } = makeUnit(word)
    el.appendChild(mask)
    if (i < arr.length - 1) el.appendChild(document.createTextNode(' '))
    words.push(unit)
  })
  el.dataset.split = 'words'
  return words
}

/**
 * Split into visual lines by grouping words that share a vertical offset.
 * Must run after fonts are loaded, otherwise the line boxes move.
 */
export function splitLines(el) {
  const words = splitWords(el)
  const lines = []
  let currentTop = null
  let current = null
  words.forEach((w) => {
    const top = Math.round(w.parentElement.offsetTop)
    if (top !== currentTop) {
      currentTop = top
      current = []
      lines.push(current)
    }
    current.push(w)
  })
  return lines
}
