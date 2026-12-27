// SPDX-License-Identifier: MIT
// The state an item page shares: its id, name, the status it answered, the sign-in state, the API client.
// useItem() from any component of the page; createItemApp() fills it.
import { inject, reactive } from 'vue'

export const ITEM_KEY = Symbol('agrhub-item')

export function createItemContext(options) {
  return reactive({
    id: options.id,
    // the name: a string, or a message key of the item's messages
    name: options.name || options.id,
    tagline: options.tagline || '',
    logo: options.logo || '',
    // 'token': the console's session or an API token; 'optional': reading is open, a change needs a token (the shell offers the
    // sign-in, a refused call opens it); 'none': the page needs no sign-in
    signIn: options.signIn || 'token',
    // signed in: the status call says so (options.signedIn(status)), or it answered with the console's session or a token
    signedIn: false,
    status: null,
    loading: true,
    needSignIn: false,
    error: '',
    api: null,
    refresh: async () => {},
    signOut: () => {}
  })
}

export function useItem() {
  const ctx = inject(ITEM_KEY, null)
  if (!ctx) throw new Error('agrhub-ui: useItem() outside an item app (createItemApp / createPublicApp)')
  return ctx
}
