/** Admin sahifalari: sessiya bo'lmasa — /admin/login */
export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/admin/login') return
  const me = useState<{ username: string } | null>('admin-me', () => null)
  try {
    me.value = await useRequestFetch()<{ username: string }>('/api/admin/me')
  } catch {
    me.value = null
    return navigateTo({ path: '/admin/login', query: { next: to.fullPath } })
  }
})
