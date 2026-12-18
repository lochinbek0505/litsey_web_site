/** SSE: yangi post kelganda ochiq sahifalarga darhol xabar beradi */
export default defineEventHandler(async (event) => {
  const stream = createEventStream(event)
  const off = onNews((e) => {
    stream.push({ event: 'news', data: JSON.stringify(e) }).catch(() => {})
  })
  const ping = setInterval(() => stream.push({ event: 'ping', data: '' }).catch(() => {}), 25_000)
  stream.onClosed(async () => {
    off()
    clearInterval(ping)
    await stream.close()
  })
  return stream.send()
})
