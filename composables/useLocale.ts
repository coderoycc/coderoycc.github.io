import { computed } from 'vue'

export type Locale = 'es' | 'en'

const STORAGE_KEY = 'coderoycc-locale'

export const useLocale = () => {
  const locale = useState<Locale>('portfolio-locale', () => 'es')
  const initialized = useState<boolean>('portfolio-locale-init', () => false)

  const setLocale = (next: Locale) => {
    locale.value = next
    if (import.meta.client) {
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignorar errores de almacenamiento privado
      }
    }
  }

  const toggleLocale = () => {
    setLocale(locale.value === 'es' ? 'en' : 'es')
  }

  const initLocale = () => {
    if (!import.meta.client || initialized.value) return
    initialized.value = true

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'es' || saved === 'en') {
        locale.value = saved
        return
      }
    } catch {
      // Ignorar errores de almacenamiento
    }

    const browserLang = navigator.language?.toLowerCase() ?? ''
    if (browserLang.startsWith('en')) {
      locale.value = 'en'
    }
  }

  return {
    locale,
    isSpanish: computed(() => locale.value === 'es'),
    isEnglish: computed(() => locale.value === 'en'),
    setLocale,
    toggleLocale,
    initLocale,
  }
}
