import { EventEmitter } from 'node:events'

/** Jarayon ichidagi voqealar shinasi: yangi post → SSE orqali ochiq sahifalarga */
export interface NewsEvent {
  type: 'created' | 'updated' | 'deleted'
  id: number
  slug?: string
  title?: string
  cat?: string
}
const bus = new EventEmitter()
bus.setMaxListeners(1000)

export const emitNews = (e: NewsEvent) => bus.emit('news', e)
export function onNews(fn: (e: NewsEvent) => void) {
  bus.on('news', fn)
  return () => bus.off('news', fn)
}
