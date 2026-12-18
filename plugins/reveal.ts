import type { Directive } from 'vue'

/**
 * v-reveal — element ko'rinish maydoniga kirganda paydo bo'lish animatsiyasi.
 *   v-reveal            → pastdan yuqoriga
 *   v-reveal="120"      → 120ms kechikish bilan
 *   v-reveal:left / :right / :zoom
 * JS o'chiq bo'lsa yoki prefers-reduced-motion bo'lsa kontent darhol ko'rinadi.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null
  const reduce = import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (import.meta.client && !reduce) {
    document.documentElement.classList.add('js-reveal')
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io?.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
  }

  const reveal: Directive<HTMLElement, number | string | undefined> = {
    getSSRProps(binding) {
      return { 'data-reveal': binding.arg ?? 'up', style: binding.value ? `--reveal-delay:${binding.value}ms` : undefined }
    },
    mounted(el, binding) {
      el.dataset.reveal = binding.arg ?? 'up'
      if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
      if (io) io.observe(el)
      else el.classList.add('is-visible')
    },
    unmounted(el) {
      io?.unobserve(el)
    },
  }
  nuxtApp.vueApp.directive('reveal', reveal)
})
