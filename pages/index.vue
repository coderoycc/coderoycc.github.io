<template>
  <div>
    <HeroSection />
    <FeaturedProjects />
    <ExperienceSection />
    <TechStack />
    <AboutSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '~/components/sections/HeroSection.vue'
import FeaturedProjects from '~/components/sections/FeaturedProjects.vue'
import ExperienceSection from '~/components/sections/ExperienceSection.vue'
import TechStack from '~/components/sections/TechStack.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ContactSection from '~/components/sections/ContactSection.vue'
import { usePortfolioData } from '~/composables/usePortfolioData'
import { useScrollReveal } from '~/composables/useScrollReveal'

const { locale, ui } = usePortfolioData()

useScrollReveal()

useSeoMeta({
  title: () => ui.value.seo.title,
  description: () => ui.value.seo.description,
  ogTitle: () => ui.value.seo.title,
  ogDescription: () => ui.value.seo.ogDescription,
  ogImage: '/og-image.jpg',
  ogType: 'website',
  ogUrl: 'https://coderoycc.github.io',
  twitterCard: 'summary_large_image',
  twitterTitle: () => ui.value.seo.title,
  twitterDescription: () => ui.value.seo.ogDescription,
  twitterImage: '/og-image.jpg',
  robots: 'index, follow',
  author: 'Roberto Carlos Chambi Calizaya',
})

useHead({
  htmlAttrs: {
    lang: () => locale.value,
  },
  link: [
    { rel: 'canonical', href: 'https://coderoycc.github.io' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Roberto Carlos Chambi Calizaya',
        jobTitle: 'Full Stack Developer & DevOps Engineer',
        url: 'https://coderoycc.github.io',
        email: 'rcchambi4@gmail.com',
        sameAs: [
          'https://github.com/coderoycc',
          'https://www.linkedin.com/in/rcchambi4',
        ],
        knowsAbout: [
          'Vue.js', 'Nuxt.js', 'TypeScript', 'OpenLayers', 'Node.js',
          'NestJS', 'Docker', 'AWS', 'PostgreSQL', 'CI/CD',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'La Paz',
          addressCountry: 'BO',
        },
      }),
    },
  ],
})
</script>
