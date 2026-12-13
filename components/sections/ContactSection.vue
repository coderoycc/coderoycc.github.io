<template>
  <section id="contact" class="contact section-padding section-divider">
    <div class="container">
      <div class="contact__card reveal">
        <div class="contact__main">
          <span class="contact__eyebrow">{{ ui.sections.contactEyebrow }}</span>
          <h2 class="contact__title">{{ ui.sections.contactTitle }}</h2>
          <p class="contact__lead">{{ ui.sections.contactLead }}</p>

          <div class="contact__actions">
            <BaseButton variant="primary" :href="`mailto:${profile.email}`">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{{ ui.contact.sendEmail }}</span>
            </BaseButton>

            <button
              type="button"
              class="contact__copy"
              @click="copyEmail"
            >
              <span class="contact__email-text">{{ profile.email }}</span>
              <span class="contact__copy-badge" :class="{ 'is-copied': copied }">
                {{ copied ? ui.contact.copied : ui.contact.copyEmail }}
              </span>
            </button>
          </div>
        </div>

        <aside class="contact__details">
          <dl class="contact__dl">
            <div class="contact__dl-row">
              <dt>{{ ui.contact.locationLabel }}</dt>
              <dd>{{ profile.location }} · {{ profile.timezone }}</dd>
            </div>
            <div class="contact__dl-row">
              <dt>{{ ui.contact.languagesLabel }}</dt>
              <dd>{{ profile.languages }}</dd>
            </div>
            <div class="contact__dl-row">
              <dt>{{ ui.contact.availabilityLabel }}</dt>
              <dd>{{ profile.availability }}</dd>
            </div>
          </dl>

          <div class="contact__links">
            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="contact__social"
            >
              <span>GitHub</span>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <a
              :href="profile.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="contact__social"
            >
              <span>LinkedIn</span>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </aside>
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
.contact__card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-10);
  padding: clamp(28px, 4.5vw, 52px);
  background:
    radial-gradient(520px 260px at 0% 0%, rgba(232, 169, 75, 0.06), transparent 65%),
    var(--color-surface-level1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

@media (min-width: 900px) {
  .contact__card {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.85fr);
    gap: var(--space-12);
    align-items: center;
  }
}

.contact__eyebrow {
  display: inline-block;
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-amber-soft);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-4);
}

.contact__title {
  font-family: var(--font-family-display);
  font-size: var(--text-heading-contact);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.12;
  letter-spacing: -0.025em;
  margin-bottom: var(--space-4);
  max-width: 18ch;
}

.contact__lead {
  font-size: var(--text-base);
  line-height: 1.7;
  color: var(--color-text-secondary);
  max-width: 48ch;
  margin-bottom: var(--space-8);
}

.contact__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.contact__copy {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  height: 44px;
  padding: 0 10px 0 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-base);
  cursor: pointer;
  transition: border-color var(--transition-fast);
  max-width: 100%;
}

.contact__copy:hover {
  border-color: var(--color-border-strong);
}

.contact__email-text {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
}

.contact__copy-badge {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-secondary);
  background-color: var(--color-surface-level2);
  padding: 4px 8px;
  border-radius: var(--radius-xs);
  white-space: nowrap;
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.contact__copy-badge.is-copied {
  color: var(--color-accent-green);
  background-color: var(--color-accent-green-12);
}

/* ── COLUMNA DERECHA ── */
.contact__details {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border-subtle);
}

@media (min-width: 900px) {
  .contact__details {
    padding-top: 0;
    padding-left: var(--space-10);
    border-top: none;
    border-left: 1px solid var(--color-border-subtle);
  }
}

.contact__dl {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.contact__dl-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.contact__dl-row dt {
  font-family: var(--font-family-mono);
  font-size: var(--text-2xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.contact__dl-row dd {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border-subtle);
}

.contact__social {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.contact__social svg {
  transition: transform var(--transition-fast);
}

.contact__social:hover {
  color: var(--color-accent-amber-soft);
}

.contact__social:hover svg {
  transform: translate(2px, -2px);
}
</style>
