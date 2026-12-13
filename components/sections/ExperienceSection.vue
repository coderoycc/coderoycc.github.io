<template>
  <section id="experience" class="experience section-padding section-divider">
    <div class="container">
      <SectionHeader
        :eyebrow="ui.sections.experienceEyebrow"
        :title="ui.sections.experienceTitle"
        :subtitle="ui.sections.experienceSubtitle"
      />

      <div class="experience__list">
        <article
          v-for="(job, index) in experience"
          :key="job.id"
          class="exp-entry reveal"
          :class="`reveal--delay-${Math.min(index + 1, 3)}`"
        >
          <!-- Columna izquierda sticky: empresa y fechas -->
          <div class="exp-entry__meta">
            <span
              class="exp-entry__period"
              :class="{ 'exp-entry__period--current': index === 0 }"
            >
              {{ job.period }}
            </span>
            <h3 class="exp-entry__company">{{ job.company }}</h3>
            <span class="exp-entry__location">{{ job.location }}</span>
          </div>

          <!-- Columna derecha: rol, contexto y logros -->
          <div class="exp-entry__content">
            <h4 class="exp-entry__role">{{ job.role }}</h4>
            <p class="exp-entry__summary">{{ job.summary }}</p>

            <ul class="exp-entry__points">
              <li
                v-for="(point, pIndex) in job.accomplishments"
                :key="pIndex"
                class="exp-entry__point"
              >
                {{ point }}
              </li>
            </ul>

            <div class="exp-entry__tags">
              <TechTag v-for="tech in job.technologies" :key="tech">
                {{ tech }}
              </TechTag>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '~/components/ui/SectionHeader.vue'
import TechTag from '~/components/ui/TechTag.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { experience, ui } = usePortfolioData()
</script>

<style scoped>
.experience__list {
  display: flex;
  flex-direction: column;
}

.exp-entry {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  padding: var(--space-8) 0;
  border-top: 1px solid var(--color-border-subtle);
}

.exp-entry:first-child {
  padding-top: 0;
  border-top: none;
}

.exp-entry:last-child {
  padding-bottom: 0;
}

@media (min-width: 840px) {
  .exp-entry {
    grid-template-columns: 260px minmax(0, 1fr);
    gap: var(--space-12);
    padding: var(--space-10) 0;
  }

  .exp-entry__meta {
    position: sticky;
    top: calc(var(--header-height) + var(--space-6));
    align-self: start;
  }
}

.exp-entry__meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.exp-entry__period {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-blue-soft);
}

.exp-entry__period--current {
  color: var(--color-accent-amber-soft);
}

.exp-entry__company {
  font-family: var(--font-family-display);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text-primary);
}

.exp-entry__location {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-muted);
}

.exp-entry__role {
  font-family: var(--font-family-sans);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.exp-entry__summary {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  line-height: 1.65;
  margin-bottom: var(--space-6);
  max-width: 64ch;
}

.exp-entry__points {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.exp-entry__point {
  position: relative;
  padding-left: 18px;
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--color-text-secondary);
  max-width: 68ch;
}

.exp-entry__point::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 1.5px;
  background-color: var(--color-accent-blue);
}

.exp-entry__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
