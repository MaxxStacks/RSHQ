// Persistence for leads, audits and newsletter consents.
// Postgres when DATABASE_URL is set (production), JSONL files otherwise (local/dev).
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export type Kind = 'audit' | 'contact' | 'newsletter' | 'booking';
let pool: import('pg').Pool | null = null;
let ready: Promise<void> | null = null;

export async function pg() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    const { Pool } = await import('pg');
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 4, ssl: process.env.PGSSLMODE === 'disable' ? undefined : process.env.DATABASE_URL.includes('railway.internal') ? undefined : { rejectUnauthorized: false } });
    ready = pool.query(`create table if not exists submissions (
      id uuid primary key, kind text not null, created_at timestamptz not null default now(),
      data jsonb not null, ip_hash text, status text not null default 'new')`).then(() => undefined);
  }
  await ready;
  return pool;
}

export async function save(kind: Kind, data: Record<string, unknown>, ipHash?: string, status = 'new') {
  const id = randomUUID();
  const p = await pg();
  if (p) {
    await p.query('insert into submissions (id, kind, data, ip_hash, status) values ($1,$2,$3,$4,$5)', [id, kind, data, ipHash ?? null, status]);
  } else {
    const dir = process.env.DATA_DIR || '.data';
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, `${kind}.jsonl`), JSON.stringify({ id, kind, created_at: new Date().toISOString(), data, ip_hash: ipHash, status }) + '\n');
  }
  return id;
}

export function storageMode() { return process.env.DATABASE_URL ? 'postgres' : 'file'; }
