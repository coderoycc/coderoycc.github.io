<template>
  <div class="visual" :class="`visual--${type}`">
    <!-- 1. Preview interactivo real de Vue Bottom Sheet Wrapper -->
    <template v-if="type === 'bottom-sheet'">
      <div class="sheet-demo">
        <div class="sheet-demo__stage" aria-hidden="true">
          <div class="sheet-demo__phone">
            <div class="sheet-demo__topbar">
              <span class="sheet-demo__pill"></span>
              <span class="sheet-demo__time">18:25</span>
            </div>

            <div class="sheet-demo__canvas">
              <div class="sheet-demo__skeleton sheet-demo__skeleton--lg"></div>
              <div class="sheet-demo__skeleton sheet-demo__skeleton--sm"></div>
            </div>

            <div
              class="sheet-demo__backdrop"
              :style="{ opacity: snapIndex === 0 ? 0.1 : snapIndex === 1 ? 0.35 : 0.62 }"
            ></div>

            <div
              class="sheet-demo__drawer"
              :style="{ height: snapHeights[snapIndex] }"
            >
              <div class="sheet-demo__handle"></div>
              <div class="sheet-demo__drawer-head">
                <span class="sheet-demo__drawer-title">BottomSheet</span>
                <span class="sheet-demo__drawer-badge">snap: {{ snapLabels[snapIndex] }}</span>
              </div>
              <div class="sheet-demo__drawer-lines">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>

        <div class="sheet-demo__controls">
          <span class="sheet-demo__hint">{{ ui.projects.trySnap }}</span>
          <div class="sheet-demo__buttons" role="group" :aria-label="ui.projects.trySnap">
            <button
              v-for="(label, idx) in ui.projects.snapStates"
              :key="idx"
              type="button"
              class="sheet-demo__btn"
              :class="{ 'is-active': snapIndex === idx }"
              @click="snapIndex = idx"
            >
              {{ label }}
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- 2. Esquema cartográfico de Geocercas / OpenLayers -->
    <template v-else-if="type === 'gis-map'">
      <div class="gis-visual" aria-hidden="true">
        <svg viewBox="0 0 360 170" fill="none" class="gis-visual__svg">
          <!-- Cuadrícula cartográfica muy suave -->
          <path d="M0 42H360M0 85H360M0 128H360M72 0V170M144 0V170M216 0V170M288 0V170" stroke="#1E1E30" stroke-width="1" />
          <!-- Trazado vial abstracto -->
          <path d="M18 145 C 88 125, 130 62, 224 72 C 280 78, 310 42, 348 26" stroke="#2B2B45" stroke-width="2" stroke-dasharray="4 4" />
          <!-- Polígono de geocerca -->
          <polygon
            points="92,46 218,32 268,94 186,136 86,112"
            fill="rgba(77, 124, 254, 0.14)"
            stroke="#4D7CFE"
            stroke-width="1.6"
          />
          <!-- Vértices de edición de geocerca -->
          <circle cx="92" cy="46" r="4" fill="#0A0A0F" stroke="#7398FF" stroke-width="1.6" />
          <circle cx="218" cy="32" r="4" fill="#0A0A0F" stroke="#7398FF" stroke-width="1.6" />
          <circle cx="268" cy="94" r="4" fill="#0A0A0F" stroke="#7398FF" stroke-width="1.6" />
          <circle cx="186" cy="136" r="4" fill="#0A0A0F" stroke="#7398FF" stroke-width="1.6" />
          <circle cx="86" cy="112" r="4" fill="#0A0A0F" stroke="#7398FF" stroke-width="1.6" />
          <!-- Puntos de visita dentro de zona -->
          <circle cx="154" cy="76" r="3.8" fill="#E8A94B" />
          <circle cx="196" cy="96" r="3.8" fill="#E8A94B" />
          <circle cx="132" cy="98" r="3.5" fill="#F5F4FB" />
        </svg>
        <div class="visual-caption">
          <span>{{ ui.projects.gisActiveZones }}</span>
          <span class="visual-caption__ok">{{ ui.projects.gisSynced }}</span>
        </div>
      </div>
    </template>

    <!-- 3. Diagrama de Clean Architecture para Notification System -->
    <template v-else-if="type === 'notifications'">
      <div class="arch-visual" aria-hidden="true">
        <div class="arch-visual__flow">
          <div class="arch-node arch-node--core">
            <span class="arch-node__tag">Core</span>
            <span class="arch-node__name">Domain</span>
          </div>
          <span class="arch-arrow">→</span>
          <div class="arch-node arch-node--port">
            <span class="arch-node__tag">Interface</span>
            <span class="arch-node__name">Port</span>
          </div>
          <span class="arch-arrow">→</span>
          <div class="arch-channels">
            <span class="arch-chip">Push</span>
            <span class="arch-chip">Email</span>
            <span class="arch-chip">SMS</span>
          </div>
        </div>
        <div class="visual-caption">
          <span>{{ ui.projects.notifChannels }}</span>
        </div>
      </div>
    </template>

    <!-- 4. Esquema de modernización de Legacy SQL -> API + React -->
    <template v-else>
      <div class="migration-visual" aria-hidden="true">
        <div class="migration-visual__track">
          <div class="mig-box mig-box--legacy">
            <span class="mig-box__eyebrow">Legacy</span>
            <span class="mig-box__label">{{ ui.projects.migrationBefore }}</span>
          </div>
          <svg width="26" height="16" viewBox="0 0 26 16" fill="none" class="mig-arrow">
            <path d="M1 8H24M18 2L24 8L18 14" stroke="#E8A94B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="mig-box mig-box--modern">
            <span class="mig-box__eyebrow">Modern</span>
            <span class="mig-box__label">{{ ui.projects.migrationAfter }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePortfolioData, type ProjectVisualType } from '~/composables/usePortfolioData'

defineProps<{
  type: ProjectVisualType
}>()

const { ui } = usePortfolioData()

const snapIndex = ref(1)
const snapHeights = ['30%', '54%', '82%']
const snapLabels = ['25%', '55%', '85%']
</script>

<style scoped>
.visual {
  background-color: var(--color-surface-base);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

/* ── 1. BOTTOM SHEET DEMO ── */
.sheet-demo {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 280px;
}

.sheet-demo__stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-5) var(--space-5) var(--space-3);
  background: radial-gradient(circle at 50% 0%, rgba(77, 124, 254, 0.08), transparent 70%);
}

.sheet-demo__phone {
  position: relative;
  width: 224px;
  height: 204px;
  border-radius: 18px 18px 10px 10px;
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface-level1);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.sheet-demo__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px 8px;
}

.sheet-demo__pill {
  width: 34px;
  height: 5px;
  border-radius: 999px;
  background-color: var(--color-border);
}

.sheet-demo__time {
  font-family: var(--font-family-mono);
  font-size: 10px;
  color: var(--color-text-muted);
}

.sheet-demo__canvas {
  padding: 8px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sheet-demo__skeleton {
  border-radius: 4px;
  background-color: var(--color-surface-level2);
}

.sheet-demo__skeleton--lg {
  height: 36px;
  width: 100%;
}

.sheet-demo__skeleton--sm {
  height: 18px;
  width: 68%;
}

.sheet-demo__backdrop {
  position: absolute;
  inset: 0;
  background-color: #05050A;
  transition: opacity 0.35s var(--ease-out-expo);
  pointer-events: none;
}

.sheet-demo__drawer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--color-surface-level2);
  border-top: 1px solid var(--color-accent-amber-40);
  border-radius: 14px 14px 0 0;
  padding: 8px 14px 12px;
  transition: height 0.42s var(--ease-out-expo);
}

.sheet-demo__handle {
  width: 32px;
  height: 3.5px;
  border-radius: 999px;
  background-color: var(--color-border-strong);
  margin: 0 auto 10px;
}

.sheet-demo__drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.sheet-demo__drawer-title {
  font-family: var(--font-family-sans);
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.sheet-demo__drawer-badge {
  font-family: var(--font-family-mono);
  font-size: 10px;
  color: var(--color-accent-amber-soft);
}

.sheet-demo__drawer-lines {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.sheet-demo__drawer-lines span {
  display: block;
  height: 8px;
  border-radius: 3px;
  background-color: var(--color-surface-level3);
}

.sheet-demo__drawer-lines span:nth-child(2) {
  width: 78%;
}

.sheet-demo__drawer-lines span:nth-child(3) {
  width: 55%;
}

.sheet-demo__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: 10px 14px;
  border-top: 1px solid var(--color-border-subtle);
  background-color: rgba(16, 16, 26, 0.75);
}

.sheet-demo__hint {
  font-family: var(--font-family-mono);
  font-size: 11px;
  color: var(--color-text-muted);
}

.sheet-demo__buttons {
  display: inline-flex;
  gap: 4px;
}

.sheet-demo__btn {
  border: 1px solid var(--color-border);
  background-color: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-family-mono);
  font-size: 11px;
  padding: 4px 9px;
  border-radius: var(--radius-xs);
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.sheet-demo__btn:hover {
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
}

.sheet-demo__btn.is-active {
  background-color: var(--color-accent-amber-14);
  border-color: var(--color-accent-amber-40);
  color: var(--color-accent-amber-soft);
}

/* ── 2. GIS MAP ── */
.gis-visual {
  display: flex;
  flex-direction: column;
}

.gis-visual__svg {
  width: 100%;
  height: 152px;
  object-fit: cover;
}

/* ── 3. CLEAN ARCHITECTURE ── */
.arch-visual {
  display: flex;
  flex-direction: column;
}

.arch-visual__flow {
  min-height: 152px;
  padding: var(--space-5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.arch-node {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-level1);
  min-width: 82px;
}

.arch-node--core {
  border-color: var(--color-accent-blue-35);
  background-color: var(--color-accent-blue-08);
}

.arch-node--port {
  border-color: var(--color-accent-amber-28);
  background-color: var(--color-accent-amber-08);
}

.arch-node__tag {
  font-family: var(--font-family-mono);
  font-size: 10px;
  color: var(--color-text-muted);
}

.arch-node__name {
  font-family: var(--font-family-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.arch-arrow {
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  font-size: 14px;
}

.arch-channels {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.arch-chip {
  font-family: var(--font-family-mono);
  font-size: 11px;
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-level1);
  border-radius: var(--radius-xs);
  padding: 2px 10px;
  text-align: center;
}

/* ── 4. MIGRATION ── */
.migration-visual {
  min-height: 152px;
  padding: var(--space-5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.migration-visual__track {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  flex-wrap: wrap;
  width: 100%;
}

.mig-box {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  flex: 1;
  min-width: 104px;
}

.mig-box--legacy {
  background-color: rgba(16, 16, 26, 0.55);
  border-style: dashed;
}

.mig-box--modern {
  background-color: var(--color-accent-blue-05);
  border-color: var(--color-accent-blue-35);
}

.mig-box__eyebrow {
  font-family: var(--font-family-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
}

.mig-box--modern .mig-box__eyebrow {
  color: var(--color-accent-blue-soft);
}

.mig-box__label {
  font-family: var(--font-family-mono);
  font-size: 12px;
  color: var(--color-text-primary);
}

.mig-arrow {
  flex-shrink: 0;
}

/* ── CAPTION COMPARTIDO ── */
.visual-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 8px 12px;
  border-top: 1px solid var(--color-border-subtle);
  font-family: var(--font-family-mono);
  font-size: 11px;
  color: var(--color-text-muted);
}

.visual-caption__ok {
  color: var(--color-accent-green);
}
</style>
