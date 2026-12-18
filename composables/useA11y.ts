const KEY = 'iiv-a11y'
const MIN = 0.875
const MAX = 1.5
const STEP = 0.125

interface A11yState {
  scale: number
  contrast: boolean
  gray: boolean
  noimg: boolean
}

const defaults = (): A11yState => ({ scale: 1, contrast: false, gray: false, noimg: false })

/** Ko'zi ojizlar rejimi: shrift kattaligi, yuqori kontrast, oq-qora, rasmlarsiz. localStorage'da saqlanadi. */
export function useA11y() {
  const state = useState<A11yState>('a11y', defaults)
  const panelOpen = useState('a11y-panel', () => false)

  function apply() {
    if (import.meta.server) return
    const el = document.documentElement
    el.style.setProperty('--fs-scale', String(state.value.scale))
    el.classList.toggle('a11y-contrast', state.value.contrast)
    el.classList.toggle('a11y-gray', state.value.gray)
    el.classList.toggle('a11y-noimg', state.value.noimg)
    try {
      localStorage.setItem(KEY, JSON.stringify(state.value))
    } catch {
      /* private mode */
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) state.value = { ...defaults(), ...JSON.parse(raw) }
    } catch {
      /* ignore */
    }
    apply()
  }

  const inc = () => {
    state.value.scale = Math.min(MAX, +(state.value.scale + STEP).toFixed(3))
    apply()
  }
  const dec = () => {
    state.value.scale = Math.max(MIN, +(state.value.scale - STEP).toFixed(3))
    apply()
  }
  const toggle = (k: 'contrast' | 'gray' | 'noimg') => {
    state.value[k] = !state.value[k]
    apply()
  }
  const reset = () => {
    state.value = defaults()
    apply()
  }

  const canInc = computed(() => state.value.scale < MAX)
  const canDec = computed(() => state.value.scale > MIN)
  const percent = computed(() => Math.round(state.value.scale * 100))

  return { state, panelOpen, load, inc, dec, toggle, reset, canInc, canDec, percent }
}
