<template>
  <div class="trayectoria-page">
    <div class="container">
      <div class="trayectoria-page__nav">
        <NuxtLink to="/" class="back-link">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M12.5 8H3.5M7.25 4.25L3.5 8L7.25 11.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ locale === 'es' ? 'Volver al inicio' : 'Back to home' }}</span>
        </NuxtLink>
      </div>
    </div>

    <ExperienceSection />
  </div>
</template>

<script setup lang="ts">
import ExperienceSection from '~/components/sections/ExperienceSection.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'
import { useScrollReveal } from '~/composables/useScrollReveal'

const { locale } = usePortfolioData()

useScrollReveal()

useSeoMeta({
  title: () =>
    locale.value === 'es'
      ? 'Experiencia Profesional — Roberto Carlos Chambi'
      : 'Work Experience — Roberto Carlos Chambi',
  description: () =>
    locale.value === 'es'
      ? 'Trayectoria profesional y proyectos en producción de Roberto Carlos Chambi como Full Stack Developer.'
      : 'Work history and production engineering experience of Roberto Carlos Chambi, Full Stack Developer.',
  ogImage: '/og-image.jpg',
  ogType: 'profile',
  robots: 'index, follow',
})

useHead({
  htmlAttrs: {
    lang: () => locale.value,
  },
  link: [
    { rel: 'canonical', href: 'https://coderoycc.github.io/trayectoria' },
  ],
})
</script>

<style scoped>
.trayectoria-page {
  padding-top: calc(var(--header-height) + var(--space-8));
}

.trayectoria-page__nav {
  margin-bottom: var(--space-2);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-level1);
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.back-link:hover {
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
}
</style>
