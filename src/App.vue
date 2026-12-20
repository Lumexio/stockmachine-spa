<script setup>
import { RouterView } from 'vue-router'
import TopBar from './components/TopBar.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <TopBar />
  <main id="main"><RouterView /></main>
  <SiteFooter />
</template>
