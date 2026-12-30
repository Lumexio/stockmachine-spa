<script setup>
import { computed } from 'vue'
import { fill, useI18n } from '../i18n.js'
import Window from '../components/Window.vue'

const SUPPORT_EMAIL = 'support@stockmachine.online'

// Privacy policy or terms: plain-language sections from src/locales/legal/.
const props = defineProps({ page: { type: String, required: true } })
const { t } = useI18n()
const doc = computed(() => t.value.legal[props.page])
</script>

<template>
  <div class="page">
    <Window :id="`legal-${page}`" :title="doc.title">
      <article class="legal">
        <h1 class="page-title">{{ doc.title }}</h1>
        <p class="page-note">{{ t.legal.updated }}</p>
        <section v-for="section in doc.sections" :key="section.h">
          <h2>{{ section.h }}</h2>
          <p>{{ fill(section.p, { email: SUPPORT_EMAIL }) }}</p>
        </section>
      </article>
    </Window>
  </div>
</template>
