/**
 * Lightweight typed JSON file store.
 *
 * - File-based persistence (one JSON per "table")
 * - Atomic writes via temp file + rename
 * - Sync API (Node fs) — fine for Next.js Node runtime API routes
 * - Auto-creates the data directory on first use
 *
 * Suitable for small admin panels / CMS workloads (hundreds–low thousands of rows).
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DATA_DIR = path.join(process.cwd(), 'data', 'db');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function fileFor(table: string) {
  return path.join(DATA_DIR, `${table}.json`);
}

export interface Row {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export class Store<T extends Row> {
  private cache: T[] | null = null;

  constructor(private table: string, private seed: () => T[] = () => []) {}

  private load(): T[] {
    if (this.cache) return this.cache;
    ensureDir();
    const f = fileFor(this.table);
    if (!fs.existsSync(f)) {
      const seeded = this.seed();
      this.cache = seeded;
      this.persist();
      return seeded;
    }
    try {
      const raw = fs.readFileSync(f, 'utf8');
      this.cache = raw.trim() ? (JSON.parse(raw) as T[]) : [];
    } catch {
      this.cache = [];
    }
    return this.cache;
  }

  private persist() {
    if (!this.cache) return;
    ensureDir();
    const f = fileFor(this.table);
    const tmp = `${f}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.cache, null, 2), 'utf8');
    fs.renameSync(tmp, f);
  }

  /** Return ALL rows. Internal copy returned (safe to mutate). */
  all(): T[] {
    return this.load().map((r) => ({ ...r }));
  }

  findBy<K extends keyof T>(key: K, value: T[K]): T | undefined {
    const row = this.load().find((r) => r[key] === value);
    return row ? { ...row } : undefined;
  }

  findById(id: string): T | undefined {
    return this.findBy('id' as keyof T, id as T[keyof T]);
  }

  count(): number {
    return this.load().length;
  }

  insert(row: Omit<T, 'id' | 'createdAt' | 'updatedAt'> & Partial<Pick<T, 'id'>>): T {
    const list = this.load();
    const now = new Date().toISOString();
    const id = (row.id as string | undefined) ?? crypto.randomUUID();
    const next = { ...(row as object), id, createdAt: now, updatedAt: now } as T;
    list.push(next);
    this.persist();
    return { ...next };
  }

  update(id: string, patch: Partial<Omit<T, 'id' | 'createdAt'>>): T | undefined {
    const list = this.load();
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return undefined;
    const merged = {
      ...list[idx],
      ...patch,
      updatedAt: new Date().toISOString(),
    } as T;
    list[idx] = merged;
    this.persist();
    return { ...merged };
  }

  delete(id: string): boolean {
    const list = this.load();
    const before = list.length;
    const filtered = list.filter((r) => r.id !== id);
    if (filtered.length === before) return false;
    this.cache = filtered;
    this.persist();
    return true;
  }

  /** Replace whole table — used for ordering, bulk imports, etc. */
  replaceAll(rows: T[]) {
    this.cache = rows.map((r) => ({ ...r }));
    this.persist();
  }
}
