export type Theme = 'dark' | 'light'
const KEY = 'iiv-theme'

/** Kunduzgi/tungi tema. Tanlov localStorage'da, birinchi kirishda tizim sozlamasi olinadi. */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'dark')

  function apply(t: Theme) {
    theme.value = t
    if (import.meta.server) return
    document.documentElement.dataset.theme = t
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#FFFFFF' : '#13202E')
    try {
      localStorage.setItem(KEY, t)
    } catch {
      /* private mode */
    }
  }
  function init() {
    const cur = document.documentElement.dataset.theme
    theme.value = cur === 'light' ? 'light' : 'dark'
  }
  const toggle = () => apply(theme.value === 'dark' ? 'light' : 'dark')
  return { theme, toggle, apply, init }
}

/** <head> ichida bo'yashdan oldin ishlaydi — temaning "miltillashi" bo'lmaydi. */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem('${KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`
