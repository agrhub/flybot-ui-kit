// SPDX-License-Identifier: MIT
// The REST client of an item: /apps/<id>/<path>, the console's token (localStorage "streamos.token", same origin) as a
// Bearer, JSON in and out. A 401 marks the page as signed out (the sign-in screen shows); errors are ApiError.
import { readStorage, writeStorage } from '@kit/utils/storage.js'

export const TOKEN_KEY = 'streamos.token'

export class ApiError extends Error {
  constructor(message, { status = 0, code = '', body = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.body = body
  }
}

export const consoleToken = () => readStorage(TOKEN_KEY, '') || ''
export const setConsoleToken = (token) => writeStorage(TOKEN_KEY, token || null)

/**
 * createApi('my-item') -> api(path, { method, body, query, token, raw, signal })
 *   path: relative to /apps/<id>/ ('status', 'incidents?state=open'); an absolute path ('/api/v1/...') is used as is
 *   token: the Bearer (default: the console's); raw: return the Response
 */
/** the app's REST: the folder above the page (/apps/<id>/ on the App Host, /StreamOSHub/apps/<id>/ on the StreamOS Hub for AMS) */
export function restBase(id) {
  const m = typeof location !== 'undefined' && location.pathname.match(/^(.*\/apps\/[^/]+\/)ui(\/|$)/)
  return m ? m[1] : '/apps/' + id + '/'
}

export function createApi(id, { tokenKey = TOKEN_KEY, onUnauthorized = null, onForbidden = null, base = null } = {}) {
  const root = base || restBase(id)
  return async function api(path, { method = 'GET', body, query, token, raw = false, signal, headers = {} } = {}) {
    let url = path.charAt(0) === '/' ? path : root + path
    if (query) {
      const q = new URLSearchParams()
      for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== null && v !== '') q.set(k, v)
      const s = q.toString()
      if (s) url += (url.includes('?') ? '&' : '?') + s
    }
    // a raw call (a PDF, a CSV) takes what the server sends; the others ask for JSON
    const h = { Accept: raw ? '*/*' : 'application/json', ...headers }
    const bearer = token === undefined ? readStorage(tokenKey, '') : token
    if (bearer) h.Authorization = 'Bearer ' + bearer
    let payload
    if (body instanceof FormData || body instanceof Blob || typeof body === 'string') payload = body
    else if (body !== undefined) {
      h['Content-Type'] = 'application/json'
      payload = JSON.stringify(body)
    }
    let res
    try {
      res = await fetch(url, { method, headers: h, body: payload, signal })
    } catch (e) {
      if (e && e.name === 'AbortError') throw e
      throw new ApiError(e && e.message ? e.message : 'network', { code: 'network' })
    }
    if (raw && res.ok) return res
    const type = res.headers.get('Content-Type') || ''
    const data = type.includes('json') ? await res.json().catch(() => null) : res.status === 204 ? null : await res.text().catch(() => null)
    if (!res.ok) {
      if (res.status === 401 && onUnauthorized) onUnauthorized()
      if (res.status === 403 && onForbidden) onForbidden()
      const msg = (data && typeof data === 'object' && (data.message || data.error)) || res.statusText || 'HTTP ' + res.status
      throw new ApiError(String(msg), { status: res.status, code: (data && data.code) || '', body: data })
    }
    return data
  }
}
