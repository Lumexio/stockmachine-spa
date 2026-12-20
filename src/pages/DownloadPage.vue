<script setup>
import { onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGlobe } from '@fortawesome/free-solid-svg-icons'
import { faAndroid, faLinux, faWindows } from '@fortawesome/free-brands-svg-icons'
import { fill, useI18n } from '../i18n.js'
import Window from '../components/Window.vue'

const DESKTOP = 'https://github.com/Lumexio/stockmachine-desktop/releases/latest'
const MOBILE = 'https://github.com/Lumexio/stockmachine-mobile/releases/latest'
const { t } = useI18n()
const loading = ref(true)
const desktopVersion = ref('')
const mobileVersion = ref('')
const windowsUrl = ref(DESKTOP)
const linuxUrl = ref(DESKTOP)
const androidUrl = ref(MOBILE)

// The latest release's files, straight from GitHub; the release pages stay as the fallback.
async function latest(repo) {
  const response = await fetch(`https://api.github.com/repos/Lumexio/${repo}/releases/latest`)
  return response.ok ? response.json() : null
}
const asset = (release, ext) => (release?.assets ?? []).find((file) => file.name.endsWith(ext))?.browser_download_url

onMounted(async () => {
  try {
    const desktop = await latest('stockmachine-desktop')
    desktopVersion.value = desktop?.tag_name ?? ''
    windowsUrl.value = asset(desktop, '.exe') || DESKTOP
    linuxUrl.value = asset(desktop, '.deb') || DESKTOP
    const mobile = await latest('stockmachine-mobile')
    mobileVersion.value = mobile?.tag_name ?? ''
    androidUrl.value = asset(mobile, '.apk') || MOBILE
  } catch {
    // Offline or rate-limited: the buttons keep pointing at the release pages.
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1 class="page-title">{{ t.download.title }}</h1>
      <p class="page-intro">{{ t.download.intro }}</p>
    </header>
    <div class="apps">
      <Window id="app-desktop" :title="t.download.desktop" tone="var(--sky)">
        <p>{{ t.download.desktopBody }}</p>
        <div class="app-buttons">
          <a class="btn btn-primary" :href="windowsUrl"><span><FontAwesomeIcon :icon="faWindows" /> {{ t.download.windows }}</span></a>
          <a class="btn" :href="linuxUrl"><span><FontAwesomeIcon :icon="faLinux" /> {{ t.download.linux }}</span></a>
        </div>
        <p class="page-note" aria-live="polite">{{ loading ? t.download.checking : desktopVersion ? fill(t.download.latest, { version: desktopVersion }) : '' }}</p>
      </Window>
      <Window id="app-android" :title="t.download.android" tone="var(--mint)">
        <p>{{ t.download.androidBody }}</p>
        <div class="app-buttons">
          <a class="btn btn-primary" :href="androidUrl"><span><FontAwesomeIcon :icon="faAndroid" /> {{ t.download.apk }}</span></a>
        </div>
        <p class="page-note">{{ loading ? t.download.checking : mobileVersion ? fill(t.download.latest, { version: mobileVersion }) : '' }}</p>
      </Window>
      <Window id="app-web" :title="t.download.web" tone="var(--gold)">
        <p>{{ t.download.webBody }}</p>
        <div class="app-buttons">
          <a class="btn btn-primary" href="https://app.stockmachine.online"><span><FontAwesomeIcon :icon="faGlobe" /> {{ t.download.openWeb }}</span></a>
        </div>
      </Window>
    </div>
    <p class="page-note-block">{{ t.download.note }}</p>
  </div>
</template>
