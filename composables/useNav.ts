export interface NavItem {
  key: string
  to: string
}
export interface MenuLink {
  label: string // i18n kaliti
  to: string
  external?: boolean
}
export interface MenuColumn {
  title: string
  links: MenuLink[]
}
export type FeatureKind = 'about' | 'education' | 'admission' | 'staff' | 'news'
export interface MenuItem extends NavItem {
  cols?: MenuColumn[]
  feature?: FeatureKind
  icon?: string
}

/** Universitet uslubidagi mega-menyu tuzilmasi */
export const MENU: MenuItem[] = [
  {
    key: 'about',
    to: '/about',
    feature: 'about',
    cols: [
      {
        title: 'menu.col.lyceum',
        links: [
          { label: 'menu.history', to: '/about#h-history' },
          { label: 'menu.mission', to: '/about#h-mission' },
          { label: 'menu.leaders', to: '/about#h-leaders' },
          { label: 'menu.structure', to: '/about#h-structure' },
        ],
      },
      {
        title: 'menu.col.activity',
        links: [
          { label: 'nav.staff', to: '/staff' },
          { label: 'nav.documents', to: '/documents' },
          { label: 'menu.pride', to: '/#pride-title' },
          { label: 'menu.partners', to: '/#partners' },
        ],
      },
    ],
  },
  {
    key: 'education',
    to: '/education',
    feature: 'education',
    cols: [
      {
        title: 'menu.col.study',
        links: [
          { label: 'menu.tracks', to: '/education#h-tracks' },
          { label: 'menu.subjects', to: '/education#h-subjects' },
          { label: 'menu.schedule', to: '/education#h-schedule' },
          { label: 'menu.routine', to: '/education#h-routine' },
        ],
      },
      {
        title: 'menu.col.resources',
        links: [
          { label: 'nav.library', to: '/library' },
          { label: 'menu.eresources', to: '/library?cat=edu' },
          { label: 'menu.legal', to: '/documents?cat=law' },
        ],
      },
    ],
  },
  {
    key: 'admission',
    to: '/admission',
    feature: 'admission',
    cols: [
      {
        title: 'menu.col.applicants',
        links: [
          { label: 'menu.rules', to: '/admission' },
          { label: 'menu.steps', to: '/admission#h-steps' },
          { label: 'menu.reqdocs', to: '/admission#h-docs' },
          { label: 'menu.faq', to: '/admission#h-faq' },
        ],
      },
      {
        title: 'menu.col.apply',
        links: [
          { label: 'menu.application', to: '/documents/ariza' },
          { label: 'menu.results', to: '/admission#h-results' },
          { label: 'menu.ask', to: '/contact?topic=admission' },
        ],
      },
    ],
  },
  {
    key: 'staff',
    to: '/staff',
    feature: 'staff',
    cols: [
      {
        title: 'menu.col.departments',
        links: [
          { label: 'staff.depts.Rahbariyat', to: '/staff?dept=Rahbariyat' },
          { label: 'staff.depts.Pedagoglar', to: '/staff?dept=Pedagoglar' },
          { label: 'staff.depts.Murabbiylar', to: '/staff?dept=Murabbiylar' },
          { label: 'staff.book', to: '/contact?topic=appointment' },
        ],
      },
    ],
  },
  {
    key: 'news',
    to: '/news',
    feature: 'news',
    cols: [
      {
        title: 'menu.col.news',
        links: [
          { label: 'news.cats.events', to: '/news?cat=events' },
          { label: 'news.cats.sport', to: '/news?cat=sport' },
          { label: 'news.cats.edu', to: '/news?cat=edu' },
          { label: 'news.cats.notice', to: '/news?cat=notice' },
        ],
      },
      {
        title: 'menu.col.media',
        links: [
          { label: 'nav.gallery', to: '/gallery' },
          { label: 'footer.telegram', to: 'https://t.me/IIVsamAl', external: true },
        ],
      },
    ],
  },
  { key: 'documents', to: '/documents' },
  { key: 'contact', to: '/contact' },
]

/** Auditoriya bo'yicha tezkor havolalar (topbar) */
export const AUDIENCE: NavItem[] = [
  { key: 'applicants', to: '/admission' },
  { key: 'cadets', to: '/education#h-schedule' },
  { key: 'parents', to: '/education#h-routine' },
]

// Footer va xarita uchun yassi ro'yxat
export const MAIN_NAV: NavItem[] = MENU.map(({ key, to }) => ({ key, to }))
export const EXTRA_NAV: NavItem[] = [
  { key: 'gallery', to: '/gallery' },
  { key: 'library', to: '/library' },
]

export function useNav() {
  const route = useRoute()
  const localePath = useLocalePath()
  const mobileOpen = useState('mobile-menu', () => false)
  const searchOpen = useState('search-open', () => false)

  function isActive(to: string) {
    const p = localePath(to.split(/[?#]/)[0]!)
    return route.path === p || route.path.startsWith(`${p}/`)
  }
  /** "/about#h-history" kabi manzilni joriy tilga moslaydi */
  function linkTo(to: string) {
    if (/^https?:/.test(to)) return to
    const [pathQ, hash] = to.split('#')
    const [path, query] = pathQ!.split('?')
    return localePath({ path: path || '/', query: Object.fromEntries(new URLSearchParams(query ?? '')), hash: hash ? `#${hash}` : undefined })
  }
  return { mobileOpen, searchOpen, isActive, linkTo }
}
