import { describe, it, expect } from 'vitest'
import { LOCALES, LANGUAGES } from '../i18n.js'

// Every English key exists in every language as real text, with the same {placeholders} and list lengths.
const flatten = (value, prefix = '') =>
  Object.entries(value).flatMap(([key, child]) =>
    child && typeof child === 'object' ? flatten(child, `${prefix}${key}.`) : [[`${prefix}${key}`, child]])
const placeholders = (text) => (String(text).match(/\{\w+\}/g) || []).sort()

describe('translations', () => {
  const english = Object.fromEntries(flatten(LOCALES.en))
  it('offers en, es, fr, ja and ru', () => {
    expect(LANGUAGES.map(([code]) => code)).toEqual(['en', 'es', 'fr', 'ja', 'ru'])
  })
  for (const [code, locale] of Object.entries(LOCALES)) {
    it(`${code} has every key with real text`, () => {
      const entries = Object.fromEntries(flatten(locale))
      expect(Object.keys(entries).sort()).toEqual(Object.keys(english).sort())
      for (const [key, text] of Object.entries(entries)) {
        expect(String(text).trim(), key).not.toBe('')
        expect(placeholders(text), key).toEqual(placeholders(english[key]))
      }
    })
  }
})
