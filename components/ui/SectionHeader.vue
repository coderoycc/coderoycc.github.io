<template>
  <header class="section-header reveal reveal--subtle">
    <div class="section-header__top">
      <span v-if="eyebrow" class="section-header__eyebrow">
        <span class="section-header__tick" aria-hidden="true"></span>
        {{ eyebrow }}
      </span>
      <div class="section-header__rule reveal--line" aria-hidden="true"></div>
    </div>
    <div class="section-header__content">
      <h2 class="section-header__title">{{ title }}</h2>
      <p v-if="subtitle" class="section-header__subtitle">{{ subtitle }}</p>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
}>()
</script>

<style scoped>
.section-header {
  margin-bottom: var(--section-header-mb);
}

.section-header__top {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.section-header__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-accent-amber-soft);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.section-header__tick {
  width: 2px;
  height: 11px;
  border-radius: 2px;
  background-color: var(--color-accent-amber);
}

.section-header__rule {
  height: 1px;
  flex: 1;
  background: linear-gradient(90deg, var(--color-border-strong) 0%, var(--color-border-subtle) 65%, transparent 100%);
}

.section-header__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-3);
  align-items: end;
}

@media (min-width: 840px) {
  .section-header__content {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: var(--space-8);
  }
}

.section-header__title {
  font-family: var(--font-family-display);
  font-size: var(--text-heading-section);
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.section-header__subtitle {
  font-family: var(--font-family-sans);
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 46ch;
}
</style>
