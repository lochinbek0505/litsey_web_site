#!/usr/bin/env node
/**
 * Admin qo'shish yoki parolini almashtirish:
 *   npm run admin:user -- <login>
 * Parol terminalda so'raladi (ekranda ko'rinmaydi).
 */
import { DatabaseSync } from 'node:sqlite'
import { randomBytes, scryptSync } from 'node:crypto'
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'

const username = process.argv[2]
if (!username) {
  console.error('Foydalanish: npm run admin:user -- <login>')
  process.exit(1)
}

function ask(q) {
  return new Promise((res) => {
    const { stdin, stdout } = process
    stdout.write(q)
    stdin.setRawMode?.(true)
    stdin.resume()
    let pw = ''
    stdin.on('data', function onData(ch) {
      const c = ch.toString()
      if (c === '\r' || c === '\n') {
        stdin.setRawMode?.(false)
        stdin.pause()
        stdin.off('data', onData)
        stdout.write('\n')
        res(pw)
      } else if (c === '\u0003') process.exit(1)
      else if (c === '\u007f') pw = pw.slice(0, -1)
      else pw += c
    })
  })
}

const pw = await ask('Yangi parol (kamida 10 belgi): ')
if (pw.length < 10) {
  console.error('Parol juda qisqa.')
  process.exit(1)
}
const salt = randomBytes(16)
const hash = `scrypt$${salt.toString('base64')}$${scryptSync(pw, salt, 64).toString('base64')}`
const dir = resolve(process.env.DATA_DIR || '.data')
mkdirSync(dir, { recursive: true })
const db = new DatabaseSync(resolve(dir, 'litsey.db'))
db.exec(`CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, pass_hash TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`)
db.prepare('INSERT INTO admins (username, pass_hash) VALUES (?, ?) ON CONFLICT(username) DO UPDATE SET pass_hash = excluded.pass_hash').run(username, hash)
console.log(`✓ ${username} saqlandi`)
