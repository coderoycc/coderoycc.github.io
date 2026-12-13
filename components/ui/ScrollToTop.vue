<template>
  <Transition name="scroll-top">
    <button
      v-if="isVisible"
      type="button"
      class="scroll-top"
      :aria-label="ui.footer.backToTop"
      @click="scrollToTop"
    >
      <svg
        class="scroll-top__icon"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8 12.5V3.5M4.25 7.25L8 3.5L11.75 7.25"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { ui } = usePortfolioData()

const SHOW_THRESHOLD = 420
const scrollY = ref(0)

const isVisible = computed(() => scrollY.value > SHOW_THRESHOLD)

function handleScroll() {
  scrollY.value = window.scrollY
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.scroll-top {
  position: fixed;
  bottom: var(--space-6);
  right: var(--space-6);
  z-index: 90;

  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: var(--color-surface-level1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  cursor: pointer;
  box-shadow: var(--shadow-card);

  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background-color var(--transition-fast),
    transform var(--transition-fast);
}

.scroll-top:hover {
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
  background-color: var(--color-surface-level2);
  transform: translateY(-2px);
}

.scroll-top__icon {
  width: 16px;
  height: 16px;
}

.scroll-top-enter-active,
.scroll-top-leave-active {
  transition: opacity 0.25s ease, transform 0.25s var(--ease-out-expo);
}

.scroll-top-enter-from,
.scroll-top-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@media (max-width: 480px) {
  .scroll-top {
    bottom: var(--space-4);
    right: var(--space-4);
  }
}
</style>
