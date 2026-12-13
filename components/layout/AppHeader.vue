<template>
  <header class="app-header" :class="{ 'app-header--scrolled': isScrolled }">
    <div class="container app-header__container">
      <!-- Wordmark limpio sin <RC/> -->
      <NuxtLink to="/" class="brand-mark" aria-label="Roberto Chambi">
        <span class="brand-mark__full">Roberto Chambi</span>
        <span class="brand-mark__compact">R. Chambi</span>
        <span class="brand-mark__dot">.</span>
      </NuxtLink>

      <!-- Navegación principal con scroll spy -->
      <nav class="app-header__nav" :aria-label="ui.nav.projects">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`/#${item.id}`"
          class="app-header__link"
          :class="{ 'app-header__link--active': activeSection === item.id }"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Controles derecha: selector de idioma + menú móvil -->
      <div class="app-header__right">
        <div
          class="lang-switch"
          role="group"
          :aria-label="ui.nav.switchLang"
        >
          <span
            class="lang-switch__thumb"
            :class="{ 'lang-switch__thumb--en': locale === 'en' }"
            aria-hidden="true"
          ></span>
          <button
            type="button"
            class="lang-switch__btn"
            :class="{ 'is-active': locale === 'es' }"
            :aria-pressed="locale === 'es'"
            @click="setLocale('es')"
          >
            ES
          </button>
          <button
            type="button"
            class="lang-switch__btn"
            :class="{ 'is-active': locale === 'en' }"
            :aria-pressed="locale === 'en'"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          class="app-header__hamburger"
          :class="{ 'is-open': menuOpen }"
          :aria-label="menuOpen ? ui.nav.closeMenu : ui.nav.openMenu"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <!-- Barra ultrafina de progreso de lectura -->
    <div class="app-header__progress" aria-hidden="true">
      <div
        class="app-header__progress-bar"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      ></div>
    </div>

    <!-- Menú móvil -->
    <Transition name="menu-slide">
      <nav
        v-if="menuOpen"
        class="app-header__mobile-menu"
        aria-label="Mobile navigation"
      >
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`/#${item.id}`"
          class="app-header__mobile-link"
          :class="{ 'is-active': activeSection === item.id }"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </a>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useLocale } from '~/composables/useLocale'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { locale, setLocale } = useLocale()
const { ui } = usePortfolioData()

const menuOpen = ref(false)
const isScrolled = ref(false)
const scrollProgress = ref(0)
const activeSection = ref<string>('')

const navItems = computed(() => [
  { id: 'projects', label: ui.value.nav.projects },
  { id: 'experience', label: ui.value.nav.experience },
  { id: 'stack', label: ui.value.nav.stack },
  { id: 'about', label: ui.value.nav.about },
  { id: 'contact', label: ui.value.nav.contact },
])

let sectionObserver: IntersectionObserver | null = null

function handleScroll() {
  const y = window.scrollY
  isScrolled.value = y > 16

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0

  if (y < 240) {
    activeSection.value = ''
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)

  const sections = ['projects', 'experience', 'stack', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el))

  if (sections.length && 'IntersectionObserver' in window) {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          activeSection.value = visible[0].target.id
        }
      },
      {
        rootMargin: '-32% 0px -55% 0px',
        threshold: [0.1, 0.35],
      }
    )

    sections.forEach((sec) => sectionObserver?.observe(sec))
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  sectionObserver?.disconnect()
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background-color: transparent;
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    backdrop-filter 0.25s ease;
}

.app-header--scrolled {
  background-color: var(--color-surface-overlay-header);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom-color: var(--color-border-subtle);
}

.app-header__container {
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
}

.brand-mark__compact {
  display: none;
}

/* ── NAV ── */
.app-header__nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.app-header__link {
  position: relative;
  font-family: var(--font-family-sans);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  padding: 6px 2px;
  transition: color var(--transition-fast);
}

.app-header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background-color: var(--color-accent-blue);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.28s var(--ease-out-expo);
}

.app-header__link:hover,
.app-header__link--active {
  color: var(--color-text-primary);
}

.app-header__link--active::after {
  transform: scaleX(1);
}

/* ── CONTROLES DERECHA ── */
.app-header__right {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-shrink: 0;
}

/* ── SELECTOR ES / EN ── */
.lang-switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 3px;
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-level1);
  border: 1px solid var(--color-border);
  width: 78px;
}

.lang-switch__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: calc(100% - 6px);
  border-radius: var(--radius-xs);
  background-color: var(--color-surface-level3);
  border: 1px solid var(--color-border-strong);
  transition: transform 0.25s var(--ease-out-expo);
  pointer-events: none;
}

.lang-switch__thumb--en {
  transform: translateX(100%);
}

.lang-switch__btn {
  position: relative;
  z-index: 1;
  border: 0;
  background: transparent;
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  height: 24px;
  cursor: pointer;
  transition: color var(--transition-fast);
}

.lang-switch__btn.is-active,
.lang-switch__btn:hover {
  color: var(--color-text-primary);
}

/* ── HAMBURGER ── */
.app-header__hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  background: var(--color-surface-level1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: border-color var(--transition-fast);
}

.app-header__hamburger:hover {
  border-color: var(--color-border-strong);
}

.app-header__hamburger span {
  display: block;
  width: 16px;
  height: 1.5px;
  background-color: var(--color-text-primary);
  transition: transform 0.24s var(--ease-out-expo);
}

.app-header__hamburger.is-open span:nth-child(1) {
  transform: translateY(3.25px) rotate(45deg);
}

.app-header__hamburger.is-open span:nth-child(2) {
  transform: translateY(-3.25px) rotate(-45deg);
}

/* ── BARRA DE PROGRESO ── */
.app-header__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1.5px;
  pointer-events: none;
}

.app-header__progress-bar {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--color-accent-blue) 0%, var(--color-accent-amber) 100%);
  opacity: 0.85;
  transform-origin: left center;
  will-change: transform;
}

/* ── MENÚ MÓVIL ── */
.app-header__mobile-menu {
  display: flex;
  flex-direction: column;
  padding: var(--space-3) var(--container-padding-x) var(--space-5);
  background-color: var(--color-surface-overlay-menu-mobile);
  border-bottom: 1px solid var(--color-border);
}

.app-header__mobile-link {
  font-family: var(--font-family-sans);
  font-size: var(--text-md);
  font-weight: 500;
  color: var(--color-text-secondary);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border-subtle);
  transition: color var(--transition-fast);
}

.app-header__mobile-link:last-child {
  border-bottom: none;
}

.app-header__mobile-link:hover,
.app-header__mobile-link.is-active {
  color: var(--color-text-primary);
}

.menu-slide-enter-active,
.menu-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.24s var(--ease-out-expo);
}

.menu-slide-enter-from,
.menu-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 820px) {
  .app-header__nav {
    display: none;
  }

  .app-header__hamburger {
    display: flex;
  }
}

@media (min-width: 821px) {
  .app-header__mobile-menu {
    display: none;
  }
}

@media (max-width: 420px) {
  .brand-mark__full {
    display: none;
  }
  .brand-mark__compact {
    display: inline;
  }
}
</style>
