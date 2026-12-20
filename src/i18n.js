import { computed, reactive } from 'vue'
import en from './locales/en.js'
import es from './locales/es.js'
import fr from './locales/fr.js'
import ja from './locales/ja.js'
import ru from './locales/ru.js'

export const LOCALES = { en, es, fr, ja, ru }
export const LANGUAGES = [['en', 'English'], ['es', 'Español'], ['fr', 'Français'], ['ja', '日本語'], ['ru', 'Русский']]
const KEY = 'stockmachine.lang'

// The saved choice, else the browser's language, else English.
function initial() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved in LOCALES) return saved
  } catch { /* storage blocked: fall through */ }
  const browser = ((typeof navigator !== 'undefined' && navigator.language) || 'en').slice(0, 2)
  return browser in LOCALES ? browser : 'en'
}

const state = reactive({ lang: initial() })

export function setLang(code) {
  if (!(code in LOCALES)) return
  state.lang = code
  try { localStorage.setItem(KEY, code) } catch { /* not saved, still switched */ }
  document.documentElement.lang = code
}

export function useI18n() {
  return { t: computed(() => LOCALES[state.lang]), lang: computed(() => state.lang), setLang }
}

/** Puts values into {placeholders}, so each language orders the words its own way. */
export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match))
