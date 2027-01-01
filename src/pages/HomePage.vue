<script setup>
import { RouterLink } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBoxesStacked, faClockRotateLeft, faTriangleExclamation, faWarehouse, faUsers, faFileExport, faLaptop, faLanguage, faTableList,
} from '@fortawesome/free-solid-svg-icons'
import { useI18n } from '../i18n.js'
import Window from '../components/Window.vue'
import StockBoard from '../components/StockBoard.vue'

const ICONS = [faBoxesStacked, faClockRotateLeft, faTriangleExclamation, faWarehouse, faUsers, faFileExport, faLaptop, faLanguage]
const { t } = useI18n()
</script>

<template>
  <div class="page">
    <section class="hero">
      <div class="hero-copy">
        <h1 class="page-title">{{ t.home.title }}</h1>
        <p class="page-intro">{{ t.home.body }}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="https://app.stockmachine.online/register">{{ t.home.ctaFree }}</a>
          <RouterLink class="btn" to="/pricing">{{ t.home.ctaPricing }}</RouterLink>
        </div>
        <p class="page-note">{{ t.home.freeNote }}</p>
      </div>
      <Window id="board" :title="t.board.title" :sticker="t.board.sticker">
        <template #icon><FontAwesomeIcon :icon="faTableList" /></template>
        <StockBoard />
      </Window>
    </section>

    <Window id="features" :title="t.home.featuresTitle" tone="var(--sky)">
      <div class="features">
        <div v-for="(feature, i) in t.home.features" :key="feature.title" class="feature">
          <FontAwesomeIcon :icon="ICONS[i]" size="lg" />
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.desc }}</p>
        </div>
      </div>
    </Window>

    <Window id="merchantgo" :title="t.home.merchantgoTitle">
      <p class="page-intro">{{ t.home.merchantgoBody }}</p>
      <div class="hero-actions">
        <a class="btn" href="https://merchantgo.store">{{ t.home.merchantgoCta }}</a>
      </div>
    </Window>
  </div>
</template>
