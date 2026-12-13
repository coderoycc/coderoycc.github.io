<template>
  <section class="hero">
    <div class="container">
      <!-- Bloque superior: identidad + resumen para reclutadores -->
      <div class="hero__top">
        <div class="hero__main">
          <p class="hero__eyebrow intro-enter intro-enter--1">
            <svg class="hero__eyebrow-mark" width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <rect x="4" y="0.5" width="5" height="5" rx="1" transform="rotate(45 4 0.5)" fill="currentColor" />
            </svg>
            <span>{{ profile.eyebrow }}</span>
          </p>

          <h1 class="hero__name intro-enter intro-enter--2">
            {{ profile.name }}<br />
            <span class="hero__lastname">{{ profile.lastName }}</span>
          </h1>

          <p class="hero__lead intro-enter intro-enter--3">
            <span
              v-for="(seg, idx) in profile.leadSegments"
              :key="idx"
              :class="seg.accent ? `lead-accent lead-accent--${seg.accent}` : undefined"
            >{{ seg.text }}</span>
          </p>

          <div class="hero__cta-row intro-enter intro-enter--4">
            <BaseButton variant="primary" href="#projects">
              <span>{{ ui.hero.viewWork }}</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </BaseButton>
            <BaseButton variant="ghost" href="#experience">
              {{ ui.hero.viewExperience }}
            </BaseButton>
          </div>

          <div class="hero__direct intro-enter intro-enter--5">
            <button
              type="button"
              class="hero__email-btn"
              @click="copyEmail"
            >
              <svg class="hero__direct-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span class="hero__email-val">{{ profile.email }}</span>
              <span class="hero__email-state" :class="{ 'is-copied': copied }">
                {{ copied ? ui.hero.copied : ui.hero.copyEmail }}
              </span>
            </button>

            <span class="hero__sep" aria-hidden="true">/</span>

            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="hero__ext-link"
            >
              <span>GitHub</span>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>

            <span class="hero__sep" aria-hidden="true">/</span>

            <a
              :href="profile.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="hero__ext-link"
            >
              <span>LinkedIn</span>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Columna derecha editorial con iconos sutiles -->
        <aside
          class="hero__summary intro-enter intro-enter--3"
          :aria-label="ui.hero.summaryLabel"
        >
          <dl class="summary-list">
            <div class="summary-item">
              <dt class="summary-item__dt">
                <svg class="summary-icon summary-icon--amber" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="20" height="14" x="2" y="7" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                <span>{{ ui.hero.experienceLabel }}</span>
              </dt>
              <dd class="summary-item__dd">
                <span class="summary-item__strong">{{ profile.experienceBrief }}</span>
                <span class="summary-item__sub">{{ profile.previousCompany }}</span>
              </dd>
            </div>

            <div class="summary-item">
              <dt class="summary-item__dt">
                <svg class="summary-icon summary-icon--blue" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
                <span>{{ ui.hero.stackLabel }}</span>
              </dt>
              <dd class="summary-item__dd summary-item__mono">
                {{ profile.coreStackBrief }}
              </dd>
            </div>

            <div class="summary-item">
              <dt class="summary-item__dt">
                <svg class="summary-icon summary-icon--blue" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
                <span>{{ ui.hero.availabilityLabel }}</span>
              </dt>
              <dd class="summary-item__dd">
                {{ profile.availability }}
              </dd>
            </div>

            <div class="summary-item">
              <dt class="summary-item__dt">
                <svg class="summary-icon summary-icon--amber" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <span>{{ ui.hero.languagesLabel }}</span>
              </dt>
              <dd class="summary-item__dd">
                <span>{{ profile.languages }}</span>
                <span class="summary-item__sub">{{ profile.degreeBrief }}</span>
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <!-- Franja inferior: 3 pruebas reales clicables antes del scroll -->
      <div
        class="hero__proofs intro-enter intro-enter--5"
        :aria-label="ui.hero.proofsLabel"
      >
        <a
          v-for="(proof, index) in profile.heroProofs"
          :key="index"
          :href="proof.href"
          :target="proof.external ? '_blank' : undefined"
          :rel="proof.external ? 'noopener noreferrer' : undefined"
          class="proof-col"
          :class="{ 'proof-col--amber': proof.accent === 'amber' }"
        >
          <div class="proof-col__top">
            <span class="proof-col__meta">{{ proof.meta }}</span>
            <svg
              class="proof-col__arrow"
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                v-if="proof.external"
                d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                v-else
                d="M8 3.5V12.5M4.5 9L8 12.5L11.5 9"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <p class="proof-col__title">{{ proof.title }}</p>
          <p class="proof-col__detail">{{ proof.detail }}</p>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'

const { profile, ui } = usePortfolioData()

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

async function copyEmail() {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(profile.value.email)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${profile.value.email}`
  }
}

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<style scoped>
.hero {
  padding-top: calc(var(--header-height) + clamp(44px, 7vh, 76px));
  padding-bottom: clamp(56px, 7vh, 88px);
}

/* ── BLOQUE SUPERIOR ── */
.hero__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-10);
  align-items: start;
  margin-bottom: clamp(44px, 6vw, 68px);
}

@media (min-width: 960px) {
  .hero__top {
    grid-template-columns: minmax(0, 1.28fr) minmax(0, 0.88fr);
    gap: var(--space-12);
  }
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-amber-soft);
  letter-spacing: 0.04em;
  margin-bottom: var(--space-4);
}

.hero__eyebrow-mark {
  color: var(--color-accent-amber);
  flex-shrink: 0;
}

.hero__name {
  font-family: var(--font-family-display);
  font-size: var(--text-heading-hero);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.032em;
  color: var(--color-text-primary);
  text-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  margin-bottom: var(--space-5);
}

.hero__lastname {
  color: #C4C2D8;
}

.hero__lead {
  font-family: var(--font-family-sans);
  font-size: clamp(15px, 1.35vw, 17px);
  line-height: 1.72;
  color: var(--color-text-secondary);
  max-width: 58ch;
  margin-bottom: var(--space-8);
}

/* Resaltado limpio solo en palabras clave */
.lead-accent {
  color: var(--color-text-primary);
  font-weight: 500;
}

.lead-accent--blue {
  text-decoration: underline;
  text-decoration-color: var(--color-accent-blue-35);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}

.lead-accent--amber {
  color: var(--color-accent-amber-soft);
  text-decoration: underline;
  text-decoration-color: var(--color-accent-amber-28);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}

.lead-accent--strong {
  color: var(--color-text-primary);
}

.hero__cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

/* ── CONTACTO DIRECTO TEXTUAL ── */
.hero__direct {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.hero__direct-icon {
  color: var(--color-accent-amber);
  flex-shrink: 0;
}

.hero__email-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  color: var(--color-text-primary);
  transition: color var(--transition-fast);
}

.hero__email-btn:hover .hero__email-val {
  color: var(--color-accent-blue-soft);
}

.hero__email-state {
  font-size: 11px;
  color: var(--color-text-muted);
  padding: 2px 7px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--color-border);
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.hero__email-btn:hover .hero__email-state {
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
}

.hero__email-state.is-copied {
  color: var(--color-accent-green);
  border-color: rgba(74, 222, 128, 0.35);
}

.hero__sep {
  color: var(--color-border-strong);
  user-select: none;
}

.hero__ext-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.hero__ext-link svg {
  color: var(--color-text-muted);
  transition: color var(--transition-fast), transform var(--transition-fast);
}

.hero__ext-link:hover {
  color: var(--color-text-primary);
}

.hero__ext-link:hover svg {
  color: var(--color-accent-amber);
  transform: translate(1.5px, -1.5px);
}

/* ── COLUMNA DERECHA: RESUMEN EJECUTIVO EDITORIAL ── */
.hero__summary {
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border-subtle);
}

@media (min-width: 960px) {
  .hero__summary {
    padding-top: 4px;
    padding-left: var(--space-8);
    border-top: none;
    border-left: 1px solid var(--color-border);
  }
}

.summary-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.summary-item__dt {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-family-mono);
  font-size: 11px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.summary-icon {
  flex-shrink: 0;
}

.summary-icon--amber {
  color: var(--color-accent-amber);
}

.summary-icon--blue {
  color: var(--color-accent-blue-soft);
}

.summary-item__dd {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  line-height: 1.55;
  padding-left: 20px;
}

.summary-item__strong {
  font-weight: 500;
  color: var(--color-text-primary);
}

.summary-item__sub {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.summary-item__mono {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: #CFCDE2;
  line-height: 1.65;
}

/* ── FRANJA INFERIOR: 3 PRUEBAS REALES ── */
.hero__proofs {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--color-border-subtle);
  border-bottom: 1px solid var(--color-border-subtle);
}

@media (min-width: 820px) {
  .hero__proofs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.proof-col {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-5) 0;
  border-bottom: 1px solid var(--color-border-subtle);
  transition: background-color var(--transition-fast);
}

.proof-col:last-child {
  border-bottom: none;
}

@media (min-width: 820px) {
  .proof-col {
    padding: var(--space-6) var(--space-6);
    border-bottom: none;
    border-right: 1px solid var(--color-border-subtle);
  }

  .proof-col:first-child {
    padding-left: 0;
  }

  .proof-col:last-child {
    padding-right: 0;
    border-right: none;
  }
}

.proof-col::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 1.5px;
  background: linear-gradient(90deg, var(--color-accent-blue), var(--color-accent-amber));
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.35s var(--ease-out-expo);
}

.proof-col:hover::before {
  transform: scaleX(1);
}

.proof-col__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.proof-col__meta {
  font-family: var(--font-family-mono);
  font-size: 11px;
  color: var(--color-accent-blue-soft);
}

.proof-col--amber .proof-col__meta {
  color: var(--color-accent-amber-soft);
}

.proof-col__arrow {
  color: var(--color-text-muted);
  transition: color var(--transition-fast), transform var(--transition-fast);
}

.proof-col:hover .proof-col__arrow {
  color: var(--color-accent-blue-soft);
  transform: translate(2px, -1px);
}

.proof-col--amber:hover .proof-col__arrow {
  color: var(--color-accent-amber);
}

.proof-col__title {
  font-family: var(--font-family-display);
  font-size: var(--text-md);
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: -0.015em;
  transition: color var(--transition-fast);
}

.proof-col:hover .proof-col__title {
  color: #FFFFFF;
}

.proof-col__detail {
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-text-secondary);
}
</style>
