import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { DimensionLevel, Facet, Locale, SubDimension, TypeId } from './types';

export interface SubmissionRow {
  id: string;
  created_at: string;
  email: string;
  age: number;
  gender: string;
  locale: Locale;
  type_id: TypeId;
  e_level: DimensionLevel;
  r_level: DimensionLevel;
  e_score: number;
  r_score: number;
  sub_scores_json: string;
  facet_scores_json: string;
  answers_json: string;
}

export interface SubmissionRecord {
  id: string;
  createdAt: string;
  email: string;
  age: number;
  gender: string;
  locale: Locale;
  typeId: TypeId;
  eLevel: DimensionLevel;
  rLevel: DimensionLevel;
  eScore: number;
  rScore: number;
  subScores: Record<SubDimension, number>;
  facetScores: Record<Facet, number>;
  answers: Record<string, number>;
}

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'iea-persona.db');

let dbInstance: Database.Database | null = null;

function getDb(): Database.Database {
  if (dbInstance) return dbInstance;
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      email TEXT NOT NULL,
      age INTEGER NOT NULL,
      gender TEXT NOT NULL,
      locale TEXT NOT NULL DEFAULT 'zh-TW',
      type_id TEXT NOT NULL,
      e_level TEXT NOT NULL,
      r_level TEXT NOT NULL,
      e_score REAL NOT NULL,
      r_score REAL NOT NULL,
      sub_scores_json TEXT NOT NULL,
      facet_scores_json TEXT NOT NULL,
      answers_json TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_submissions_type_id ON submissions(type_id);
    CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions(email);
  `);
  dbInstance = db;
  return db;
}

function rowToRecord(row: SubmissionRow): SubmissionRecord {
  return {
    id: row.id,
    createdAt: row.created_at,
    email: row.email,
    age: row.age,
    gender: row.gender,
    locale: row.locale,
    typeId: row.type_id,
    eLevel: row.e_level,
    rLevel: row.r_level,
    eScore: row.e_score,
    rScore: row.r_score,
    subScores: JSON.parse(row.sub_scores_json),
    facetScores: JSON.parse(row.facet_scores_json),
    answers: JSON.parse(row.answers_json),
  };
}

export function insertSubmission(rec: SubmissionRecord): void {
  const db = getDb();
  db.prepare(`
    INSERT INTO submissions (
      id, created_at, email, age, gender, locale, type_id,
      e_level, r_level, e_score, r_score,
      sub_scores_json, facet_scores_json, answers_json
    ) VALUES (
      @id, @created_at, @email, @age, @gender, @locale, @type_id,
      @e_level, @r_level, @e_score, @r_score,
      @sub_scores_json, @facet_scores_json, @answers_json
    )
  `).run({
    id: rec.id,
    created_at: rec.createdAt,
    email: rec.email,
    age: rec.age,
    gender: rec.gender,
    locale: rec.locale,
    type_id: rec.typeId,
    e_level: rec.eLevel,
    r_level: rec.rLevel,
    e_score: rec.eScore,
    r_score: rec.rScore,
    sub_scores_json: JSON.stringify(rec.subScores),
    facet_scores_json: JSON.stringify(rec.facetScores),
    answers_json: JSON.stringify(rec.answers),
  });
}

export function getSubmissionById(id: string): SubmissionRecord | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM submissions WHERE id = ?').get(id) as SubmissionRow | undefined;
  return row ? rowToRecord(row) : null;
}

export function listSubmissionsByEmail(email: string): SubmissionRecord[] {
  const db = getDb();
  const normalized = email.trim().toLowerCase();
  const rows = db
    .prepare('SELECT * FROM submissions WHERE LOWER(email) = ? ORDER BY created_at DESC LIMIT 200')
    .all(normalized) as SubmissionRow[];
  return rows.map(rowToRecord);
}

export function listSubmissions(options?: { search?: string; typeId?: string }): SubmissionRecord[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: Record<string, string> = {};

  if (options?.typeId && options.typeId !== 'ALL') {
    clauses.push('type_id = @typeId');
    params.typeId = options.typeId;
  }
  if (options?.search && options.search.trim()) {
    clauses.push('(LOWER(email) LIKE @search OR LOWER(type_id) LIKE @search OR LOWER(id) LIKE @search)');
    params.search = `%${options.search.trim().toLowerCase()}%`;
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM submissions ${where} ORDER BY created_at DESC LIMIT 5000`)
    .all(params) as SubmissionRow[];
  return rows.map(rowToRecord);
}

export function deleteSubmission(id: string): boolean {
  const db = getDb();
  const info = db.prepare('DELETE FROM submissions WHERE id = ?').run(id);
  return info.changes > 0;
}

export function getStats() {
  const db = getDb();
  const totalRow = db.prepare('SELECT COUNT(*) as total, AVG(e_score) as avgE, AVG(r_score) as avgR FROM submissions').get() as {
    total: number;
    avgE: number | null;
    avgR: number | null;
  };
  const byType = db.prepare('SELECT type_id as typeId, COUNT(*) as count FROM submissions GROUP BY type_id ORDER BY count DESC').all() as {
    typeId: TypeId;
    count: number;
  }[];
  const byGender = db.prepare('SELECT gender, COUNT(*) as count FROM submissions GROUP BY gender ORDER BY count DESC').all() as {
    gender: string;
    count: number;
  }[];
  const byAge = db.prepare(`
    SELECT
      CASE
        WHEN age < 18 THEN 'Under 18'
        WHEN age BETWEEN 18 AND 24 THEN '18-24'
        WHEN age BETWEEN 25 AND 34 THEN '25-34'
        WHEN age BETWEEN 35 AND 44 THEN '35-44'
        ELSE '45+'
      END as band,
      COUNT(*) as count
    FROM submissions
    GROUP BY band
    ORDER BY MIN(age) ASC
  `).all() as { band: string; count: number }[];

  return {
    total: totalRow.total || 0,
    avgE: totalRow.avgE ? Math.round(totalRow.avgE * 100) / 100 : 0,
    avgR: totalRow.avgR ? Math.round(totalRow.avgR * 100) / 100 : 0,
    byType,
    byGender,
    byAge,
  };
}
