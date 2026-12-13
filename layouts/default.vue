<template>
  <div class="layout-default">
    <a href="#main-content" class="skip-link">{{ ui.nav.skipToContent }}</a>
    <AppHeader />
    <main id="main-content" class="main-content">
      <slot />
    </main>
    <AppFooter />
    <ScrollToTop />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import ScrollToTop from '~/components/ui/ScrollToTop.vue'
import { useLocale } from '~/composables/useLocale'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { initLocale } = useLocale()
const { ui } = usePortfolioData()

onMounted(() => {
  initLocale()
})
</script>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

.skip-link {
  position: fixed;
  top: -100px;
  left: var(--space-4);
  z-index: 200;
  background-color: var(--color-accent-blue);
  color: #08090F;
  font-weight: 600;
  font-size: var(--text-sm);
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  transition: top 0.15s ease;
}

.skip-link:focus {
  top: var(--space-4);
}
</style>
