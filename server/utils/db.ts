import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

/**
 * SQLite (Node 22 ichki moduli). Fayl: DATA_DIR/litsey.db (standart: .data/litsey.db)
 * Jadvallar birinchi ishga tushishda yaratiladi va data/*.json dan to'ldiriladi.
 */
let db: DatabaseSync | null = null

export function dataDir() {
  return resolve(process.env.DATA_DIR || '.data')
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tg_id INTEGER UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  cat TEXT NOT NULL DEFAULT 'events',
  date TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  img TEXT,
  thumb TEXT,
  cover_is_doc INTEGER NOT NULL DEFAULT 0,
  gallery TEXT NOT NULL DEFAULT '[]',
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '[]',
  source TEXT,
  status TEXT NOT NULL DEFAULT 'published',
  pinned INTEGER NOT NULL DEFAULT 0,
  edited INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS news_date ON news(status, date DESC);

CREATE TABLE IF NOT EXISTS staff (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dept TEXT NOT NULL,
  name TEXT NOT NULL,
  rank TEXT NOT NULL DEFAULT '{}',
  role TEXT NOT NULL DEFAULT '{}',
  exp INTEGER NOT NULL DEFAULT 0,
  days TEXT NOT NULL DEFAULT '{}',
  bio TEXT NOT NULL DEFAULT '{}',
  img TEXT,
  sort INTEGER NOT NULL DEFAULT 0,
  visible INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  cat TEXT NOT NULL,
  kind TEXT NOT NULL,
  url TEXT,
  number TEXT,
  date TEXT,
  title TEXT NOT NULL DEFAULT '{}',
  sort INTEGER NOT NULL DEFAULT 0,
  visible INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  topic TEXT NOT NULL,
  staff TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS typos (
  id TEXT PRIMARY KEY,
  text TEXT NOT NULL,
  context TEXT,
  comment TEXT,
  page TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  pass_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`

export function useDb(): DatabaseSync {
  if (db) return db
  const file = resolve(dataDir(), 'litsey.db')
  mkdirSync(dirname(file), { recursive: true })
  db = new DatabaseSync(file)
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;')
  db.exec(SCHEMA)
  seed(db)
  return db
}

export function getSetting<T>(key: string, fallback: T): T {
  const row = useDb().prepare('SELECT value FROM settings WHERE key = ?').get(key) as { value: string } | undefined
  return row ? (JSON.parse(row.value) as T) : fallback
}
export function setSetting(key: string, value: unknown) {
  useDb()
    .prepare('INSERT INTO settings(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .run(key, JSON.stringify(value))
}

/** Birinchi ishga tushishda mavjud JSON ma'lumotlarni bazaga ko'chiradi */
function seed(d: DatabaseSync) {
  const count = (t: string) => (d.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as { n: number }).n
  if (count('news') === 0) {
    const ins = d.prepare(
      `INSERT INTO news (tg_id, slug, cat, date, views, img, thumb, cover_is_doc, gallery, title, excerpt, body, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    for (const n of seedNews) {
      ins.run(n.id, n.slug, n.cat, n.date, n.views, n.img, n.thumb, n.coverIsDoc ? 1 : 0, JSON.stringify(n.gallery ?? []), n.title, n.excerpt ?? '', JSON.stringify(n.body ?? []), n.source ?? null)
    }
  }
  if (count('staff') === 0) {
    const ins = d.prepare('INSERT INTO staff (id, dept, name, rank, role, exp, days, bio, img, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    seedStaff.forEach((s, i) => ins.run(s.id, s.dept, s.name, JSON.stringify(s.rank), JSON.stringify(s.role), s.exp, JSON.stringify(s.days), JSON.stringify(s.bio), s.img ?? null, i))
  }
  if (count('documents') === 0) {
    const ins = d.prepare('INSERT INTO documents (id, cat, kind, url, number, date, title, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    seedDocs.forEach((x, i) => ins.run(x.id, x.cat, x.kind, x.url ?? null, x.number ?? null, x.date ?? null, JSON.stringify(x.title), i))
  }
}
