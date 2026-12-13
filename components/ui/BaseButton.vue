<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : (type || 'button')"
    :class="['base-button', `base-button--${variant || 'primary'}`]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
defineProps<{
  href?: string
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'ghost'
}>()
</script>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: 40px;
  padding: 0 18px;
  font-family: var(--font-family-sans);
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: -0.005em;
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: 1px solid transparent;
  background: transparent;
  color: var(--color-text-primary);
  white-space: nowrap;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
}

.base-button:active {
  transform: translateY(1px);
}

.base-button--primary {
  background-color: var(--color-accent-blue);
  color: #FFFFFF;
  box-shadow: var(--shadow-btn-primary);
}

.base-button--primary:hover {
  background-color: #628FFF;
  box-shadow: var(--shadow-btn-primary-hover);
  transform: translateY(-1px);
}

.base-button--secondary {
  background-color: var(--color-surface-level1);
  border-color: var(--color-border-strong);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-card);
}

.base-button--secondary:hover {
  background-color: var(--color-surface-level2);
  border-color: var(--color-accent-blue-35);
  transform: translateY(-1px);
}

.base-button--ghost {
  border-color: var(--color-border);
  color: var(--color-text-secondary);
}

.base-button--ghost:hover {
  border-color: var(--color-accent-amber-28);
  color: var(--color-text-primary);
  background-color: var(--color-surface-level1);
}
</style>
