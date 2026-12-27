// SPDX-License-Identifier: MIT
// Accessibility of Element Plus parts, without changing Element Plus: the scrolling body of a drawer or a dialog (teleported to
// <body>) is reachable with the keyboard (axe: scrollable-region-focusable); a switch whose only label is its active/inactive
// text gets that text as its accessible name (axe: label). Started once per page.
let started = false
export function startA11yPatches() {
  if (started || typeof document === 'undefined' || typeof MutationObserver === 'undefined') return
  started = true
  const fix = () => {
    document.querySelectorAll('.el-drawer__body:not([tabindex]), .el-dialog__body:not([tabindex])').forEach((el) => el.setAttribute('tabindex', '0'))
    document.querySelectorAll('.el-switch').forEach((sw) => {
      const input = sw.querySelector('input')
      if (!input || input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby')) return
      const text = Array.from(sw.querySelectorAll('.el-switch__label')).map((l) => l.textContent.trim()).filter(Boolean).join(' / ')
      if (text) input.setAttribute('aria-label', text)
    })
  }
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true })
  fix()
}

/** The accessible name of a menu item: its label, and what it shows when that says more (a badge's number, a short label):
 * the visible words must be part of the name (axe: label-content-name-mismatch), the label keeps the name whole when the
 * menu is folded to icons. menuName('Clips', '3 Clips') = '3 Clips'; menuName('Clips', '3') = 'Clips 3'. */
export function menuName(label, shown) {
  const low = (v) => String(v).toLowerCase()
  if (!shown || low(label).includes(low(shown))) return label
  if (low(shown).includes(low(label))) return shown
  return label + ' ' + shown
}
