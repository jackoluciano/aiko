// Hitungan yang lebih sulit hanya untuk kelas 4 ke atas, dan basis data lama ikut mendapat kolom min_grade.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const Database = require('better-sqlite3');

const dbFile = path.join(os.tmpdir(), `aiko-grade-${process.pid}-${Date.now()}.db`);
process.env.NODE_ENV = 'test';
process.env.DB_PATH = dbFile;
process.env.JWT_SECRET = 'test-secret-with-at-least-32-characters';
execFileSync(process.execPath, [path.join(__dirname, '../scripts/seed.js')], { env: process.env, stdio: 'ignore' });

const db = require('../src/db');
const { applySchema } = require('../src/db/apply-schema');

afterAll(() => {
  db.close();
  for (const suffix of ['', '-wal', '-shm']) fs.rmSync(dbFile + suffix, { force: true });
});

const COUNTING = ['Total gulanya', '20 gram gula kira-kira', 'batas 50 gram sehari'];

test('kelas 3 hanya mendapat satu soal hitungan sederhana di modul minuman manis', () => {
  const rows = db.prepare("SELECT text, min_grade FROM questions WHERE module_id='mod_awas-minuman-manis'").all();
  const counting = rows.filter((row) => COUNTING.some((part) => row.text.includes(part)));
  expect(counting).toHaveLength(3);
  // Kelas 3 hanya mendapat satu hitungan sederhana; dua lainnya untuk kelas 4 ke atas.
  expect(counting.filter((row) => row.min_grade <= 3).map((row) => row.text)).toEqual([
    'Satu botol berisi 2 sajian, tiap sajian 15 gram gula. Total gulanya?',
  ]);
  expect(counting.filter((row) => row.min_grade === 4)).toHaveLength(2);
  // Anak kelas 3 tetap punya cukup soal di setiap tingkat.
  const forGrade3 = db.prepare("SELECT difficulty, COUNT(*) AS n FROM questions WHERE module_id='mod_awas-minuman-manis' AND min_grade<=3 GROUP BY difficulty").all();
  forGrade3.forEach((row) => expect(row.n).toBeGreaterThanOrEqual(5));
});

test('basis data lama tanpa kolom min_grade ikut diperbarui', () => {
  const old = new Database(':memory:');
  old.exec(`CREATE TABLE questions (id TEXT PRIMARY KEY, module_id TEXT NOT NULL, topic TEXT NOT NULL, text TEXT NOT NULL,
    options_json TEXT NOT NULL, correct_index INTEGER NOT NULL, difficulty INTEGER NOT NULL, explanation TEXT NOT NULL,
    image_url TEXT, source TEXT NOT NULL DEFAULT 'bank') STRICT;
    INSERT INTO questions VALUES ('q1','m','t','soal','[]',0,1,'x',NULL,'bank');`);
  applySchema(old);
  expect(old.prepare('SELECT min_grade FROM questions WHERE id=?').get('q1').min_grade).toBe(1);
  applySchema(old);
  old.close();
});
