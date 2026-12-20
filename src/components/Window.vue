<script setup>
// A panel with a title strip: an icon, a monospace label, the CPM logo's parallel stripes, and an optional sticker.
defineProps({ id: { type: String, required: true }, title: { type: String, required: true }, sticker: String, tone: String })
</script>

<template>
  <section class="win" :aria-labelledby="`${id}-title`" :style="tone ? { '--tone': tone } : undefined">
    <div class="win-titlebar">
      <span v-if="$slots.icon" class="win-icon" aria-hidden="true"><slot name="icon" /></span>
      <h2 :id="`${id}-title`" class="win-title">{{ title }}</h2>
    </div>
    <span v-if="sticker" class="sticker" aria-hidden="true">{{ sticker }}</span>
    <div class="win-body"><slot /></div>
  </section>
</template>
