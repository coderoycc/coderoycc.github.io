import { nextTick, onMounted, onUnmounted } from 'vue'

/**
 * useScrollReveal — Un único IntersectionObserver por página.
 * Se invoca una vez en la vista principal en lugar de instanciar
 * múltiples observers por componente.
 */
export const useScrollReveal = () => {
  let observer: IntersectionObserver | null = null

  const observeAll = () => {
    if (!import.meta.client) return

    observer?.disconnect()

    const targets = document.querySelectorAll('.reveal, .reveal--line')
    if (!targets.length) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('reveal--visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    )

    targets.forEach((el) => {
      if (!el.classList.contains('reveal--visible')) {
        observer?.observe(el)
      }
    })
  }

  onMounted(async () => {
    await nextTick()
    requestAnimationFrame(observeAll)
  })

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
  })

  return { refresh: observeAll }
}
