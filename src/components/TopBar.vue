<script setup>
import { RouterLink } from 'vue-router'
import { LANGUAGES, useI18n } from '../i18n.js'

const { t, lang, setLang } = useI18n()
</script>

<template>
  <header class="topbar">
    <RouterLink to="/" class="brand"><span class="brand-mark" aria-hidden="true"></span>StockMachine</RouterLink>
    <nav class="topnav" :aria-label="t.nav.label">
      <RouterLink to="/">{{ t.nav.home }}</RouterLink>
      <RouterLink to="/pricing">{{ t.nav.pricing }}</RouterLink>
      <RouterLink to="/download">{{ t.nav.download }}</RouterLink>
    </nav>
    <!-- ds-allow-native-select: a native select is the most reliable language picker on every device -->
    <select class="lang" :value="lang" :aria-label="t.nav.language" @change="setLang($event.target.value)">
      <option v-for="[code, label] in LANGUAGES" :key="code" :value="code">{{ label }}</option>
    </select>
    <a class="btn btn-primary btn-small" href="https://app.stockmachine.online/register">{{ t.nav.start }}</a>
  </header>
</template>
