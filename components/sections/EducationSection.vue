<template>
  <div class="edu-block">
    <div class="edu-group">
      <h3 class="edu-group__heading">{{ ui.sections.educationTitle }}</h3>
      <ul class="edu-degrees">
        <li v-for="(edu, index) in education" :key="index" class="edu-degree">
          <div class="edu-degree__top">
            <h4 class="edu-degree__title">{{ edu.degree }}</h4>
            <span class="edu-degree__year">{{ edu.year }}</span>
          </div>
          <p class="edu-degree__inst">
            {{ edu.institution }} · {{ edu.location }}
          </p>
        </li>
      </ul>
    </div>

    <div class="edu-group">
      <div class="edu-group__head-row">
        <h3 class="edu-group__heading">{{ ui.sections.coursesTitle }}</h3>
        <button
          v-if="courses.length > DEFAULT_VISIBLE"
          type="button"
          class="edu-toggle"
          @click="expanded = !expanded"
        >
          {{ expanded ? ui.sections.hideCourses : `${ui.sections.showAllCourses} (${courses.length})` }}
        </button>
      </div>

      <ul class="edu-courses">
        <li
          v-for="(course, index) in visibleCourses"
          :key="index"
          class="edu-course"
        >
          <span class="edu-course__year">{{ course.year }}</span>
          <div class="edu-course__info">
            <span class="edu-course__name">{{ course.name }}</span>
            <span class="edu-course__provider">{{ course.provider }}</span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { education, courses, ui } = usePortfolioData()

const DEFAULT_VISIBLE = 4
const expanded = ref(false)

const visibleCourses = computed(() =>
  expanded.value ? courses.value : courses.value.slice(0, DEFAULT_VISIBLE)
)
</script>

<style scoped>
.edu-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.edu-group__head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.edu-group__heading {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  font-weight: 500;
  color: var(--color-accent-amber-soft);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-4);
}

.edu-group__head-row .edu-group__heading {
  margin-bottom: 0;
}

.edu-degrees {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.edu-degree {
  padding: var(--space-4) var(--space-5);
  background-color: var(--color-surface-level1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
}

.edu-degree__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: 4px;
}

.edu-degree__title {
  font-family: var(--font-family-sans);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
}

.edu-degree__year {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.edu-degree__inst {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.edu-courses {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border-subtle);
}

.edu-course {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border-subtle);
}

.edu-course__year {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  width: 38px;
  flex-shrink: 0;
}

.edu-course__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.edu-course__name {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.edu-course__provider {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-muted);
}

.edu-toggle {
  border: 0;
  background: transparent;
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-secondary);
  cursor: pointer;
  padding: 2px 4px;
  transition: color var(--transition-fast);
}

.edu-toggle:hover {
  color: var(--color-accent-blue-soft);
}
</style>
