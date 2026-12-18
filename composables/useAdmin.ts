interface AdminNotice {
  id: number
  kind: 'ok' | 'error'
  text: string
}

/** Admin API chaqiruvlari: xatoni bildirishnoma qiladi, 401 da login sahifasiga qaytaradi */
export function useAdmin() {
  const notices = useState<AdminNotice[]>('admin-notices', () => [])
  const me = useState<{ username: string } | null>('admin-me', () => null)

  function notify(text: string, kind: AdminNotice['kind'] = 'ok') {
    const id = Date.now() + Math.random()
    notices.value = [...notices.value, { id, kind, text }]
    setTimeout(() => (notices.value = notices.value.filter((n) => n.id !== id)), kind === 'error' ? 7000 : 3500)
  }

  async function api<T>(url: string, opts: Parameters<typeof $fetch>[1] = {}): Promise<T> {
    try {
      return (await $fetch(url, opts as never)) as T
    } catch (e) {
      const err = e as { statusCode?: number; data?: { statusMessage?: string; message?: string }; statusMessage?: string }
      if (err.statusCode === 401) {
        me.value = null
        await navigateTo({ path: '/admin/login', query: { next: useRoute().fullPath } })
      }
      notify(err.data?.statusMessage || err.data?.message || err.statusMessage || 'Xatolik yuz berdi', 'error')
      throw e
    }
  }

  async function upload<T>(type: 'image' | 'site' | 'portrait' | 'pride' | 'pdf', files: FileList | File[]): Promise<T> {
    const fd = new FormData()
    for (const f of Array.from(files)) fd.append('file', f)
    return api<T>(`/api/admin/upload?type=${type}`, { method: 'POST', body: fd })
  }

  return { api, upload, notify, notices, me }
}

export const fmtDateTime = (iso?: string | null) =>
  iso ? new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Samarkand' }).format(new Date(iso)) : '—'

export const NEWS_CAT_LABEL: Record<string, string> = { events: 'Tadbirlar', sport: 'Sport', edu: "Ta'lim", notice: "E'lonlar" }

/** Tuzilmali kontent muharriri: /api/admin/content/:key — yuklash, o'zgarishni kuzatish, saqlash */
export async function useContentEditor<T>(key: string) {
  const { api, notify } = useAdmin()
  const data = ref<T | null>(null) as Ref<T | null>
  const saved = ref('')
  const saving = ref(false)
  const dirty = computed(() => JSON.stringify(data.value) !== saved.value)
  // Hook'lar await'dan OLDIN ro'yxatdan o'tadi (await'dan keyin komponent konteksti yo'qoladi)
  onBeforeRouteLeave(() => (dirty.value ? window.confirm('Saqlanmagan o\'zgarishlar bor. Chiqasizmi?') : true))

  const load = async () => {
    const v = await api<T>(`/api/admin/content/${key}`)
    data.value = JSON.parse(JSON.stringify(v))
    saved.value = JSON.stringify(v)
  }
  async function save() {
    saving.value = true
    try {
      const v = await api<T>(`/api/admin/content/${key}`, { method: 'PUT', body: data.value as object })
      data.value = JSON.parse(JSON.stringify(v))
      saved.value = JSON.stringify(v)
      notify('Saqlandi — saytda darhol ko\'rinadi')
    } finally {
      saving.value = false
    }
  }
  await load()
  return { data: data as Ref<T>, dirty, saving, save, reload: load }
}

/** Ro'yxat elementini siljitish */
export function moveItem<T>(list: T[], i: number, d: number) {
  const j = i + d
  if (j < 0 || j >= list.length) return
  const [x] = list.splice(i, 1)
  list.splice(j, 0, x!)
}
