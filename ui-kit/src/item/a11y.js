// SPDX-License-Identifier: Apache-2.0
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
