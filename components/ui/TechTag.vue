<template>
  <span class="tech-tag" :class="{ 'tech-tag--subtle': subtle }">
    <slot />
  </span>
</template>

<script setup lang="ts">
defineProps<{
  subtle?: boolean
}>()
</script>

<style scoped>
.tech-tag {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  background-color: var(--color-surface-level2);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xs);
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-secondary);
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.tech-tag--subtle {
  background-color: transparent;
  border-color: var(--color-border);
  color: var(--color-text-muted);
}
</style>
