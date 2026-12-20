<script setup>
import { computed, reactive, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faMinus, faPlus, faRotateLeft } from '@fortawesome/free-solid-svg-icons'
import { fill, useI18n } from '../i18n.js'

// A tiny working stock board: log entries and withdrawals, watch the minimums and the history.
// Nothing is saved and nothing leaves the page. Costs are in US dollars, formatted in the visitor's language.
const START = [
  { key: 'beans', qty: 12, min: 5, step: 1, cost: 14, cap: 30 },
  { key: 'milk', qty: 9, min: 8, step: 1, cost: 1.2, cap: 24 },
  { key: 'cups', qty: 240, min: 100, step: 20, cost: 0.08, cap: 500 },
  { key: 'lids', qty: 120, min: 100, step: 20, cost: 0.05, cap: 500 },
  { key: 'sugar', qty: 4, min: 3, step: 1, cost: 2.5, cap: 12 },
]

const { t, lang } = useI18n()
const b = computed(() => t.value.board)
const items = reactive(START.map((item) => ({ ...item })))
const log = ref([])
const announcement = ref('')
let nextId = 1

const number = (value) => new Intl.NumberFormat(lang.value).format(value)
const money = (value) => new Intl.NumberFormat(lang.value, { style: 'currency', currency: 'USD' }).format(value)
const units = computed(() => items.reduce((sum, item) => sum + item.qty, 0))
const valueCents = computed(() => items.reduce((sum, item) => sum + Math.round(item.qty * item.cost * 100), 0))
const lowCount = computed(() => items.filter((item) => item.qty < item.min).length)
const percent = (part, whole) => `${Math.min(100, (part / whole) * 100)}%`

function move(item, sign) {
  const wasLow = item.qty < item.min
  item.qty += sign * item.step
  log.value = [{ id: nextId++, key: item.key, delta: sign * item.step, after: item.qty }, ...log.value].slice(0, 5)
  const name = b.value.items[item.key]
  if (!wasLow && item.qty < item.min) announcement.value = fill(b.value.alert, { item: name, min: number(item.min) })
  else if (wasLow && item.qty >= item.min) announcement.value = fill(b.value.restocked, { item: name })
}

function reset() {
  START.forEach((start, i) => { items[i].qty = start.qty })
  log.value = []
  announcement.value = ''
}
</script>

<template>
  <div class="board">
    <table class="board-table">
      <caption class="sr-only">{{ b.caption }}</caption>
      <thead>
        <tr>
          <th scope="col">{{ b.product }}</th>
          <th scope="col" class="board-bar-cell">{{ b.level }}</th>
          <th scope="col" class="num">{{ b.stock }}</th>
          <th scope="col" class="num">{{ b.move }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.key" :class="{ 'board-row-low': item.qty < item.min }">
          <td class="board-name">
            {{ b.items[item.key] }}<span v-if="item.qty < item.min" class="board-tag">{{ b.low }}</span>
          </td>
          <td class="board-bar-cell">
            <div class="board-bar" aria-hidden="true">
              <span :style="{ width: percent(item.qty, item.cap) }"></span>
              <i class="board-min" :style="{ left: percent(item.min, item.cap) }"></i>
            </div>
          </td>
          <td class="board-qty">{{ number(item.qty) }}<small>{{ fill(b.min, { min: number(item.min) }) }}</small></td>
          <td>
            <div class="board-actions">
              <button type="button" class="btn board-step" :disabled="item.qty < item.step"
                :aria-label="fill(b.out, { n: item.step, item: b.items[item.key] })" @click="move(item, -1)">
                <FontAwesomeIcon :icon="faMinus" /> {{ item.step }}
              </button>
              <button type="button" class="btn board-step board-in"
                :aria-label="fill(b.in, { n: item.step, item: b.items[item.key] })" @click="move(item, 1)">
                <FontAwesomeIcon :icon="faPlus" /> {{ item.step }}
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="win-status board-sum">
      <span class="win-cell">{{ fill(b.units, { n: number(units) }) }}</span>
      <span class="win-cell">{{ fill(b.value, { value: money(valueCents / 100) }) }}</span>
      <span class="win-cell">{{ fill(b.lowCount, { n: lowCount }) }}</span>
    </div>

    <div class="board-log">
      <h3>{{ b.history }}</h3>
      <ol v-if="log.length">
        <li v-for="entry in log" :key="entry.id" :class="entry.delta > 0 ? 'in' : 'out'">
          {{ fill(entry.delta > 0 ? b.entry : b.withdrawal, { item: b.items[entry.key], n: Math.abs(entry.delta), qty: number(entry.after) }) }}
        </li>
      </ol>
      <p v-else class="board-log-empty">{{ b.empty }}</p>
    </div>

    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
    <div class="board-foot">
      <span>{{ b.demo }}</span>
      <button type="button" class="btn btn-small" @click="reset"><FontAwesomeIcon :icon="faRotateLeft" /> {{ b.reset }}</button>
    </div>
  </div>
</template>
