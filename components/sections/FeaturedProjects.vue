<template>
  <section id="projects" class="projects section-padding">
    <div class="container">
      <SectionHeader
        :eyebrow="ui.sections.projectsEyebrow"
        :title="ui.sections.projectsTitle"
        :subtitle="ui.sections.projectsSubtitle"
      />

      <div class="projects__layout">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.id"
          :project="project"
          class="reveal"
          :class="[
            project.featured ? 'projects__featured' : '',
            `reveal--delay-${Math.min(index + 1, 4)}`,
          ]"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '~/components/ui/SectionHeader.vue'
import ProjectCard from '~/components/ui/ProjectCard.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { projects, ui } = usePortfolioData()
</script>

<style scoped>
.projects__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
}

@media (min-width: 720px) and (max-width: 1039px) {
  .projects__layout {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .projects__featured,
  .projects__layout > :last-child {
    grid-column: 1 / -1;
  }
}

@media (min-width: 1040px) {
  .projects__layout {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .projects__featured {
    grid-column: 1 / -1;
  }
}
</style>
