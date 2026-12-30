<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from '../i18n.js'

const { t } = useI18n()
</script>

<template>
  <footer class="footer">
    <div class="footer-links">
      <a href="https://github.com/Lumexio" rel="noopener">{{ t.footer.github }}</a>
      <a href="https://www.linkedin.com/in/francisco-salazar-mendoza/" rel="noopener">{{ t.footer.linkedin }}</a>
      <a href="https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00" rel="noopener">{{ t.footer.coffee }}</a>
      <RouterLink to="/privacy">{{ t.legal.privacyLink }}</RouterLink>
      <RouterLink to="/terms">{{ t.legal.termsLink }}</RouterLink>
    </div>
    <a class="maker" href="https://cometpocketmachinery.online">{{ t.footer.maker }}</a>
    <p class="page-note">{{ t.footer.rights }}</p>
  </footer>
</template>
