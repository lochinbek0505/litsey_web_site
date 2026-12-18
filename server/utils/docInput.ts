export const DOC_CATS = ['law', 'internal', 'form'] as const
export const DOC_KINDS = ['lex', 'page', 'print', 'request', 'file'] as const
export function readDocInput(b: Record<string, unknown>) {
  const title = localized(b.title, 300)
  if (!title.uz) throw createError({ statusCode: 422, statusMessage: 'Nomi (o\'zbekcha) majburiy' })
  const kind = oneOf(b.kind, DOC_KINDS, 'file')
  const url = str(b.url, 500)
  if (kind === 'lex' && !/^https:\/\/(www\.)?lex\.uz\//.test(url)) throw createError({ statusCode: 422, statusMessage: 'lex.uz havolasi kerak' })
  if ((kind === 'file' || kind === 'page' || kind === 'print') && !url.startsWith('/')) throw createError({ statusCode: 422, statusMessage: 'Fayl yoki sahifa manzili kerak' })
  const date = str(b.date, 10)
  return {
    cat: oneOf(b.cat, DOC_CATS, 'internal'),
    kind,
    url: kind === 'request' ? null : url,
    number: str(b.number, 40) || null,
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
    title: JSON.stringify(title),
    sort: int(b.sort, 0, 9999),
    visible: b.visible === false ? 0 : 1,
  }
}
