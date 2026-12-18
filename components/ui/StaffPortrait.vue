<script setup lang="ts">
/**
 * Xodim portreti. `src` bo'lsa — haqiqiy foto; bo'lmasa — forma kiygan siluet (placeholder).
 * Haqiqiy foto: public/img/staff/<id>.webp va data/staff.json → "img": "/img/staff/<id>.webp"
 */
const props = withDefaults(
  defineProps<{ name: string; src?: string; uniform?: boolean; width?: number; height?: number; eager?: boolean }>(),
  { src: undefined, uniform: true, width: 300, height: 400, eager: false },
)
const uid = useId()
const letters = computed(() => initials(props.name))
</script>

<template>
  <div class="scope-dark relative h-full w-full overflow-hidden bg-ink-700">
    <NuxtImg
      v-if="src"
      :src="src"
      :alt="name"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      class="h-full w-full object-cover object-top"
    />
    <svg v-else viewBox="0 0 300 400" class="h-full w-full" role="img" :aria-label="name" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient :id="`bg-${uid}`" cx="50%" cy="30%" r="80%">
          <stop offset="0" stop-color="rgb(var(--ink-600))" />
          <stop offset="1" stop-color="rgb(var(--ink-900))" />
        </radialGradient>
        <linearGradient :id="`fig-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgb(var(--ink-500))" />
          <stop offset="1" stop-color="rgb(var(--ink-700))" />
        </linearGradient>
        <pattern :id="`pt-${uid}`" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="#F2B705" stroke-opacity=".06" stroke-width="2" />
        </pattern>
      </defs>
      <rect width="300" height="400" :fill="`url(#bg-${uid})`" />
      <rect width="300" height="400" :fill="`url(#pt-${uid})`" />
      <!-- yelkalar va ko'krak -->
      <path d="M40 400c0-78 40-118 110-118s110 40 110 118Z" :fill="`url(#fig-${uid})`" />
      <path v-if="uniform" d="M150 284l-26 20 26 70 26-70Z" fill="rgb(var(--ink-900))" opacity=".55" />
      <path v-if="uniform" d="M70 330l38-12M230 330l-38-12" stroke="#F2B705" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" />
      <!-- bo'yin va bosh -->
      <rect x="130" y="230" width="40" height="52" rx="14" :fill="`url(#fig-${uid})`" />
      <ellipse cx="150" cy="190" rx="50" ry="58" :fill="`url(#fig-${uid})`" />
      <!-- furajka -->
      <g v-if="uniform">
        <path d="M92 160c4-36 30-58 58-58s54 22 58 58Z" fill="rgb(var(--ink-800))" />
        <rect x="90" y="152" width="120" height="14" rx="5" fill="rgb(var(--ink-950))" />
        <path d="M96 166c22 14 86 14 108 0l6 10c-26 18-94 18-120 0Z" fill="rgb(var(--ink-950))" />
        <circle cx="150" cy="134" r="9" fill="#F2B705" opacity=".85" />
      </g>
      <text x="150" y="372" text-anchor="middle" font-family="Playfair Display, serif" font-size="30" fill="#F2B705" fill-opacity=".75">{{ letters }}</text>
    </svg>
  </div>
</template>
