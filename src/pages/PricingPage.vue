<script setup>
import { computed, ref } from 'vue'
import { fill, useI18n } from '../i18n.js'
import Window from '../components/Window.vue'

// Same limits and prices as stockmachine-backend/src/common/constants/plans.ts (the server enforces them).
const PLANS = [
  { id: 'free', solo: 0, team: 0, tone: 'var(--mint)' },
  { id: 'pro', solo: 5, team: 9, tone: 'var(--red)' },
  { id: 'max', solo: 15, team: 25, tone: 'var(--gold)' },
]
// A year costs 10 months (ANNUAL_MONTHS_CHARGED in the backend): two months free.
const YEAR_MONTHS = 10
const APP = 'https://app.stockmachine.online'
const { t, lang } = useI18n()
const p = computed(() => t.value.pricing)
const money = (value) => new Intl.NumberFormat(lang.value, { style: 'currency', currency: 'USD', minimumFractionDigits: value % 1 ? 2 : 0 }).format(value)
const yearly = ref(false)
const shown = (monthly) => (yearly.value ? monthly * YEAR_MONTHS : monthly)
const checkout = (plan, type) => `${APP}/profile?plan=${plan}&type=${type}${yearly.value ? '&interval=year' : ''}`
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1 class="page-title">{{ p.title }}</h1>
      <p class="page-intro">{{ p.intro }}</p>
    </header>
    <div class="billing-switch" role="group" :aria-label="`${p.monthly} / ${p.yearly}`">
      <button type="button" class="btn" :class="{ 'btn-primary': !yearly }" :aria-pressed="!yearly" @click="yearly = false">{{ p.monthly }}</button>
      <button type="button" class="btn" :class="{ 'btn-primary': yearly }" :aria-pressed="yearly" @click="yearly = true">
        {{ p.yearly }} <span class="plan-team">· {{ p.yearlySave }}</span>
      </button>
    </div>
    <div class="plans">
      <Window v-for="plan in PLANS" :id="`plan-${plan.id}`" :key="plan.id" :title="p.plans[plan.id].name" :tone="plan.tone"
        :sticker="plan.id === 'pro' ? p.sticker : undefined">
        <p>{{ p.plans[plan.id].tagline }}</p>
        <p class="plan-price">
          {{ money(shown(plan.solo)) }}<span class="plan-team"> {{ yearly ? p.perYear : p.perMonth }}</span>
        </p>
        <p v-if="plan.team" class="plan-team">{{ fill(p.soloTeam, { solo: money(shown(plan.solo)), team: money(shown(plan.team)) }) }}</p>
        <ul class="plan-list">
          <li v-for="feature in p.plans[plan.id].features" :key="feature">{{ feature }}</li>
        </ul>
        <div class="plan-buttons">
          <a v-if="!plan.team" class="btn btn-primary" :href="`${APP}/register`">{{ p.start }}</a>
          <template v-else>
            <a class="btn btn-primary" :href="checkout(plan.id, 'individual')">{{ fill(p.choose, { plan: `${p.plans[plan.id].name} ${p.solo}` }) }}</a>
            <a class="btn" :href="checkout(plan.id, 'team')">{{ fill(p.choose, { plan: `${p.plans[plan.id].name} ${p.team}` }) }}</a>
          </template>
        </div>
      </Window>
    </div>
    <p class="plan-note page-note-block">{{ p.note }}</p>
  </div>
</template>
