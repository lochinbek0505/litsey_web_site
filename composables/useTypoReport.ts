/** Ctrl+Enter: belgilangan matndagi xato haqida xabar berish modali. */
export function useTypoReport() {
  const open = useState('typo-open', () => false)
  const selected = useState('typo-text', () => '')
  const context = useState('typo-context', () => '')

  function capture() {
    const sel = window.getSelection()
    const text = sel?.toString().trim() ?? ''
    selected.value = text.slice(0, 500)
    const parent = sel?.anchorNode?.parentElement?.closest('p,li,h1,h2,h3,h4,td,div')
    context.value = (parent?.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 600)
    open.value = true
  }

  function listen() {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const target = e.target as HTMLElement | null
        if (target?.closest('form')) return
        e.preventDefault()
        capture()
      }
    }
    onMounted(() => window.addEventListener('keydown', handler))
    onBeforeUnmount(() => window.removeEventListener('keydown', handler))
  }

  return { open, selected, context, capture, listen }
}
