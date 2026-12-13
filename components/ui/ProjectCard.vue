<template>
  <article
    ref="cardEl"
    class="project-card"
    :class="{ 'project-card--featured': project.featured }"
    @mousemove="onPointerMove"
    @mouseleave="onPointerLeave"
  >
    <div class="project-card__spotlight" aria-hidden="true"></div>

    <!-- Visual interactivo o diagrama técnico -->
    <div class="project-card__media">
      <ProjectVisual :type="project.visual" />
    </div>

    <!-- Contenido -->
    <div class="project-card__body">
      <header class="project-card__meta">
        <span class="project-card__category">
          {{ project.year }} · {{ project.category }}
        </span>
        <span
          class="project-card__status"
          :class="{ 'project-card__status--private': project.private }"
        >
          {{ project.status }}
        </span>
      </header>

      <h3 class="project-card__title">{{ project.title }}</h3>

      <p class="project-card__description">{{ project.description }}</p>

      <p class="project-card__highlight">{{ project.highlight }}</p>

      <div class="project-card__footer">
        <div class="project-card__tags">
          <TechTag v-for="tag in project.tags" :key="tag">{{ tag }}</TechTag>
        </div>

        <div v-if="project.links" class="project-card__links">
          <a
            v-if="project.links.demo"
            :href="project.links.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link project-link--primary"
          >
            <span>{{ ui.projects.demo }}</span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a
            v-if="project.links.github"
            :href="project.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link"
          >
            <span>{{ ui.projects.github }}</span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a
            v-if="project.links.npm"
            :href="project.links.npm"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link"
          >
            <span>{{ ui.projects.npm }}</span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TechTag from '~/components/ui/TechTag.vue'
import ProjectVisual from '~/components/ui/ProjectVisual.vue'
import { usePortfolioData, type ProjectView } from '~/composables/usePortfolioData'

defineProps<{
  project: ProjectView
}>()

const { ui } = usePortfolioData()
const cardEl = ref<HTMLElement | null>(null)

function onPointerMove(event: MouseEvent) {
  const el = cardEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  el.style.setProperty('--spot-opacity', '1')
}

function onPointerLeave() {
  cardEl.value?.style.setProperty('--spot-opacity', '0')
}
</script>

<style scoped>
.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  background-color: var(--color-surface-level1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-normal),
    transform var(--transition-normal),
    background-color var(--transition-fast);
}

.project-card:hover {
  border-color: var(--color-border-strong);
  background-color: #131320;
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.project-card__spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--spot-opacity, 0);
  background: radial-gradient(
    420px circle at var(--mx, 50%) var(--my, 50%),
    rgba(82, 130, 255, 0.09),
    transparent 70%
  );
  transition: opacity 0.35s ease;
}

.project-card--featured .project-card__spotlight {
  background: radial-gradient(
    460px circle at var(--mx, 50%) var(--my, 50%),
    rgba(232, 169, 75, 0.085),
    transparent 70%
  );
}

.project-card__media,
.project-card__body {
  position: relative;
  z-index: 1;
}

.project-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

/* ── LAYOUT DESTACADO (2 COLUMNAS EN DESKTOP) ── */
@media (min-width: 900px) {
  .project-card--featured {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    gap: var(--space-8);
    padding: var(--space-8);
    align-items: stretch;
  }

  .project-card--featured .project-card__body {
    order: 1;
  }

  .project-card--featured .project-card__media {
    order: 2;
    display: flex;
  }

  .project-card--featured .project-card__media > :deep(.visual) {
    width: 100%;
  }
}

.project-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.project-card__category {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-muted);
}

.project-card__status {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-accent-blue-soft);
  background-color: var(--color-accent-blue-08);
  border: 1px solid var(--color-accent-blue-20);
  padding: 2px 8px;
  border-radius: var(--radius-xs);
}

.project-card--featured .project-card__status {
  color: var(--color-accent-amber-soft);
  background-color: var(--color-accent-amber-08);
  border-color: var(--color-accent-amber-28);
}

.project-card__status--private {
  color: var(--color-text-secondary);
  background-color: var(--color-surface-level2);
  border-color: var(--color-border);
}

.project-card__title {
  font-family: var(--font-family-display);
  font-size: var(--text-heading-card);
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
  margin-bottom: var(--space-3);
}

.project-card__description {
  font-size: var(--text-base);
  line-height: 1.65;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-4);
}

.project-card__highlight {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-primary);
  padding-left: var(--space-3);
  border-left: 2px solid var(--color-accent-blue);
  margin-bottom: var(--space-6);
}

.project-card--featured .project-card__highlight {
  border-left-color: var(--color-accent-amber);
}

.project-card__footer {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.project-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border-subtle);
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.project-link svg {
  transition: transform var(--transition-fast);
}

.project-link:hover {
  color: var(--color-text-primary);
}

.project-link:hover svg {
  transform: translate(2px, -2px);
}

.project-link--primary {
  color: var(--color-accent-blue-soft);
}

.project-link--primary:hover {
  color: var(--color-text-primary);
}
</style>
