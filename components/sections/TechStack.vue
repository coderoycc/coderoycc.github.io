<template>
  <section id="stack" class="tech-stack section-padding section-divider">
    <div class="container">
      <SectionHeader
        :eyebrow="ui.sections.stackEyebrow"
        :title="ui.sections.stackTitle"
        :subtitle="ui.sections.stackSubtitle"
      />

      <div class="stack-rows">
        <div
          v-for="(group, index) in skills"
          :key="group.id"
          class="stack-row reveal"
          :class="`reveal--delay-${Math.min(index + 1, 3)}`"
        >
          <div class="stack-row__head">
            <h3 class="stack-row__title">{{ group.label }}</h3>
          </div>

          <div class="stack-row__tiers">
            <div class="stack-tier">
              <span class="stack-tier__label">{{ ui.sections.stackPrimary }}</span>
              <ul class="stack-pills">
                <li
                  v-for="item in group.primary"
                  :key="item"
                  class="stack-pill stack-pill--primary"
                >
                  {{ item }}
                </li>
              </ul>
            </div>

            <div class="stack-tier">
              <span class="stack-tier__label stack-tier__label--muted">
                {{ ui.sections.stackSecondary }}
              </span>
              <ul class="stack-pills">
                <li
                  v-for="item in group.secondary"
                  :key="item"
                  class="stack-pill"
                >
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '~/components/ui/SectionHeader.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { skills, ui } = usePortfolioData()
</script>

<style scoped>
.stack-rows {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border-subtle);
}

.stack-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  padding: var(--space-8) 0;
  border-bottom: 1px solid var(--color-border-subtle);
}

@media (min-width: 840px) {
  .stack-row {
    grid-template-columns: 260px minmax(0, 1fr);
    gap: var(--space-12);
    align-items: start;
  }
}

.stack-row__title {
  font-family: var(--font-family-display);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}

.stack-row__tiers {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
}

@media (min-width: 640px) {
  .stack-row__tiers {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-8);
  }
}

.stack-tier {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.stack-tier__label {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-accent-amber-soft);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.stack-tier__label--muted {
  color: var(--color-text-muted);
}

.stack-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stack-pill {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background-color: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 6px 11px;
  transition:
    border-color var(--transition-fast),
    color var(--transition-fast),
    background-color var(--transition-fast);
}

.stack-pill:hover {
  border-color: var(--color-border-strong);
  color: var(--color-text-primary);
}

.stack-pill--primary {
  background-color: var(--color-surface-level1);
  border-color: var(--color-accent-blue-20);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-card);
}

.stack-pill--primary:hover {
  background-color: var(--color-accent-blue-08);
  border-color: var(--color-accent-amber-40);
}
</style>
