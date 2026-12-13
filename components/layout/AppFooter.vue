<template>
  <footer class="app-footer">
    <div class="container app-footer__inner">
      <div class="app-footer__left">
        <NuxtLink to="/" class="brand-mark" aria-label="Roberto Chambi">
          <span>Roberto Chambi</span><span class="brand-mark__dot">.</span>
        </NuxtLink>
        <p class="app-footer__meta">
          &copy; {{ currentYear }} {{ profile.name }} {{ profile.lastName }} · {{ ui.footer.builtWith }}
        </p>
      </div>

      <nav class="app-footer__links" aria-label="Social links">
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-link"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
          <span>GitHub</span>
        </a>

        <a
          :href="profile.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-link"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
          </svg>
          <span>LinkedIn</span>
        </a>

        <a :href="`mailto:${profile.email}`" class="footer-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>Email</span>
        </a>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { usePortfolioData } from '~/composables/usePortfolioData'

const { profile, ui } = usePortfolioData()
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  border-top: 1px solid var(--color-border-subtle);
  background-color: var(--color-surface-base);
  padding: var(--space-10) 0;
}

.app-footer__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  align-items: flex-start;
  justify-content: space-between;
}

.app-footer__left {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.app-footer__meta {
  font-family: var(--font-family-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.app-footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.footer-link:hover {
  color: var(--color-text-primary);
}

@media (min-width: 768px) {
  .app-footer__inner {
    flex-direction: row;
    align-items: center;
  }
}
</style>
