<template>
  <section id="about" class="about section-padding section-divider">
    <div class="container">
      <SectionHeader
        :eyebrow="ui.sections.aboutEyebrow"
        :title="ui.sections.aboutTitle"
      />

      <div class="about__grid">
        <!-- Columna izquierda: historia real + docencia -->
        <div class="about__story reveal">
          <h3 class="about__headline">{{ profile.aboutTitle }}</h3>

          <div class="about__paragraphs">
            <p
              v-for="(paragraph, idx) in profile.aboutParagraphs"
              :key="idx"
              class="about__paragraph"
            >
              {{ paragraph }}
            </p>
          </div>

          <div class="about__teaching">
            <span class="about__teaching-label">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              <span>{{ profile.teachingHighlight.label }}</span>
            </span>
            <p class="about__teaching-title">
              {{ profile.teachingHighlight.title }}
            </p>
            <p class="about__teaching-detail">
              {{ profile.teachingHighlight.detail }}
            </p>
          </div>
        </div>

        <!-- Columna derecha: educación y cursos -->
        <div class="about__education reveal reveal--delay-2">
          <EducationSection />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '~/components/ui/SectionHeader.vue'
import EducationSection from '~/components/sections/EducationSection.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { profile, ui } = usePortfolioData()
</script>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-12);
  align-items: start;
}

@media (min-width: 900px) {
  .about__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--space-16);
  }
}

.about__headline {
  font-family: var(--font-family-display);
  font-size: clamp(20px, 2.3vw, 26px);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.25;
  margin-bottom: var(--space-5);
}

.about__paragraphs {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.about__paragraph {
  font-size: var(--text-base);
  line-height: 1.75;
  color: var(--color-text-secondary);
}

.about__teaching {
  padding: var(--space-5);
  background-color: var(--color-surface-level1);
  border: 1px solid var(--color-border);
  border-left: 2px solid var(--color-accent-amber);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.about__teaching-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-accent-amber-soft);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.about__teaching-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
}

.about__teaching-detail {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}
</style>
