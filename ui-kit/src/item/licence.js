// SPDX-License-Identifier: MIT
// The licence state an item's status reports, for About: `license: { state }` (App Guard), a plain `license: "<state>"`
// string (some items' REST), or `licence: "<state>"`; '' when there is none.
export function licenceState(status) {
  const s = status || {}
  const l = s.license
  if (typeof l === 'string' && l) return l
  if (l && typeof l === 'object' && l.state) return l.state
  return s.licence || ''
}
