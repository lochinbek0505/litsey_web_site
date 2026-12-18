export const STAFF_DEPTS = ['Rahbariyat', 'Pedagoglar', 'Murabbiylar'] as const
export function readStaffInput(b: Record<string, unknown>) {
  const name = str(b.name, 100)
  if (name.length < 3) throw createError({ statusCode: 422, statusMessage: 'F.I.Sh. kamida 3 belgi' })
  const img = str(b.img, 300)
  return {
    dept: oneOf(b.dept, STAFF_DEPTS, 'Pedagoglar'),
    name,
    rank: JSON.stringify(localized(b.rank, 120)),
    role: JSON.stringify(localized(b.role, 160)),
    exp: int(b.exp, 0, 70),
    days: JSON.stringify(localized(b.days, 160)),
    bio: JSON.stringify(localized(b.bio, 1500)),
    img: img.startsWith('/') ? img : null,
    sort: int(b.sort, 0, 9999),
    visible: b.visible === false ? 0 : 1,
  }
}
