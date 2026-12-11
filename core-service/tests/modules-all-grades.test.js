// Semua modul untuk semua kelas, kesulitan awal menurut kelas, dan lencana level 3.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dbFile = path.join(os.tmpdir(), `aiko-test-${process.pid}-${Date.now()}.db`);
process.env.NODE_ENV = 'test';
process.env.DB_PATH = dbFile;
process.env.JWT_SECRET = 'test-secret-with-at-least-32-characters';

// Isi basis data uji memakai seed asli (modul, soal, lencana, akun demo).
execFileSync(process.execPath, [path.join(__dirname, '../scripts/seed.js')], { env: process.env, stdio: 'ignore' });

const request = require('supertest');
const db = require('../src/db');
const app = require('../src/app');
const { startDifficulty, selectQuestion, QUIZ_LENGTH } = require('../src/lib/adaptive');
const { syncPlayerModules } = require('../src/lib/modules');

afterAll(() => {
  db.close();
  for (const suffix of ['', '-wal', '-shm']) fs.rmSync(dbFile + suffix, { force: true });
});

let parentToken;

beforeAll(async () => {
  await request(app).post('/api/auth/register').send({ email: 'uji.kelas@aiko.test', password: 'rahasia123', consent: true });
  const login = await request(app).post('/api/auth/login').send({ email: 'uji.kelas@aiko.test', password: 'rahasia123' });
  parentToken = login.body.token;
});

async function createChild(username, grade) {
  const res = await request(app).post('/api/players').set('Authorization', `Bearer ${parentToken}`).send({
    display_name: username, username, pin: '1234', grade, daily_limit_minutes: 30, share_progress: false,
  });
  expect(res.status).toBe(201);
  return res.body.id;
}

test('kesulitan soal pertama mengikuti kelas', () => {
  expect(startDifficulty(1)).toBe(1);
  expect(startDifficulty(2)).toBe(1);
  expect(startDifficulty(3)).toBe(2);
  expect(startDifficulty(4)).toBe(2);
  expect(startDifficulty(5)).toBe(3);
  expect(startDifficulty(6)).toBe(3);
});

test('anak kelas 1 dan kelas 6 mendapat semua modul dengan urutan yang sama', async () => {
  const total = db.prepare('SELECT COUNT(*) AS n FROM modules WHERE is_active=1').get().n;
  for (const [name, grade] of [['kelas_satu', 1], ['kelas_enam', 6]]) {
    const id = await createChild(name, grade);
    const res = await request(app).get(`/api/players/${id}/path`).set('Authorization', `Bearer ${parentToken}`);
    expect(res.status).toBe(200);
    expect(res.body.modules).toHaveLength(total);
    expect(res.body.modules.map((m) => m.topic)).toContain('minuman-manis');
    expect(res.body.modules[0].status).toBe('berjalan');
    expect(res.body.modules.slice(1).every((m) => m.status === 'terkunci')).toBe(true);
  }
});

test('kuis kelas 1 dimulai dari soal mudah', async () => {
  const id = await createChild('kelas_satu_kuis', 1);
  const path1 = await request(app).get(`/api/players/${id}/path`).set('Authorization', `Bearer ${parentToken}`);
  const first = path1.body.modules[0].id;
  const res = await request(app).post(`/api/quizzes/${first}/start`).set('Authorization', `Bearer ${parentToken}`).send({ playerId: id });
  expect(res.status).toBe(200);
  const session = db.prepare('SELECT current_difficulty FROM quiz_sessions WHERE id=?').get(res.body.sessionId);
  expect(session.current_difficulty).toBe(1);
});

test('profil lama yang modulnya masih per kelas dilengkapi tanpa merusak progres', () => {
  const modules = db.prepare('SELECT id FROM modules WHERE is_active=1 ORDER BY position').all();
  const parent = db.prepare('SELECT id FROM users LIMIT 1').get();
  db.prepare(`INSERT INTO players (id,parent_id,display_name,username,pin_hash,grade,daily_limit_minutes,avatar,share_progress,created_at)
    VALUES ('lama-1',?,'Lama','profil_lama','x',1,30,NULL,0,?)`).run(parent.id, new Date().toISOString());
  // Pola lama kelas 1: hanya modul 1, 2, dan 4. Modul 4 (terakhir untuk kelas 1) sudah selesai.
  const ins = db.prepare('INSERT INTO player_modules (player_id,module_id,status,best_score) VALUES (?,?,?,0)');
  ins.run('lama-1', modules[0].id, 'selesai');
  ins.run('lama-1', modules[1].id, 'selesai');
  ins.run('lama-1', modules[3].id, 'selesai');
  syncPlayerModules('lama-1');
  const status = (i) => db.prepare('SELECT status FROM player_modules WHERE player_id=? AND module_id=?').get('lama-1', modules[i].id).status;
  expect(status(0)).toBe('selesai');
  expect(status(1)).toBe('selesai');
  expect(status(2)).toBe('berjalan'); // modul yang dulu tidak ada untuk kelas 1, langsung bisa dikerjakan
  expect(status(3)).toBe('selesai');
  expect(status(4)).toBe('terkunci'); // modul 3 belum lulus, jadi modul berikutnya belum boleh dibuka
  expect(status(5)).toBe('terkunci');
});

test('lencana level 5 diganti level 3 dan totalnya tetap 8', () => {
  const codes = db.prepare('SELECT code FROM badges ORDER BY code').all().map((b) => b.code);
  expect(codes).toContain('level_3');
  expect(codes).not.toContain('level_5');
  expect(codes).toHaveLength(8);
});

test('modul yang terbuka padahal modul sebelumnya belum lulus dikunci lagi', () => {
  const modules = db.prepare('SELECT id FROM modules WHERE is_active=1 ORDER BY position').all();
  const parent = db.prepare('SELECT id FROM users LIMIT 1').get();
  db.prepare(`INSERT INTO players (id,parent_id,display_name,username,pin_hash,grade,daily_limit_minutes,avatar,share_progress,created_at)
    VALUES ('lama-2',?,'Lama Dua','profil_lama_dua','x',3,30,NULL,0,?)`).run(parent.id, new Date().toISOString());
  // Pola data lama: modul 1 belum lulus, modul 2 selesai, modul 3 terbuka dan sedang dikerjakan.
  const ins = db.prepare('INSERT INTO player_modules (player_id,module_id,status,best_score) VALUES (?,?,?,0)');
  ins.run('lama-2', modules[0].id, 'berjalan');
  ins.run('lama-2', modules[1].id, 'selesai');
  ins.run('lama-2', modules[2].id, 'berjalan');
  db.prepare(`INSERT INTO quiz_sessions (id,player_id,module_id,status,current_difficulty,total_questions,correct_count,score,passed,started_at,duration_seconds)
    VALUES ('sesi-lama','lama-2',?,'active',2,6,0,0,0,?,0)`).run(modules[2].id, new Date().toISOString());
  syncPlayerModules('lama-2');
  const status = (i) => db.prepare('SELECT status FROM player_modules WHERE player_id=? AND module_id=?').get('lama-2', modules[i].id).status;
  expect(status(0)).toBe('berjalan');
  expect(status(1)).toBe('selesai'); // riwayat lulus tidak dihapus
  expect(status(2)).toBe('terkunci');
  expect(db.prepare("SELECT status FROM quiz_sessions WHERE id='sesi-lama'").get().status).toBe('abandoned');
});

test('kuis yang tidak lulus tidak membuka modul berikutnya', async () => {
  const id = await createChild('gagal_kuis', 3);
  const path1 = await request(app).get(`/api/players/${id}/path`).set('Authorization', `Bearer ${parentToken}`);
  const [first, second] = path1.body.modules;
  let res = await request(app).post(`/api/quizzes/${first.id}/start`).set('Authorization', `Bearer ${parentToken}`).send({ playerId: id });
  expect(res.body.totalQuestions || res.body.total_questions || QUIZ_LENGTH).toBe(QUIZ_LENGTH);
  const sessionId = res.body.sessionId;
  let question = res.body.question;
  for (let i = 0; i < QUIZ_LENGTH; i += 1) {
    const q = db.prepare('SELECT correct_index FROM questions WHERE id=?').get(question.id);
    res = await request(app).post(`/api/quizzes/${sessionId}/answer`).set('Authorization', `Bearer ${parentToken}`)
      .send({ questionId: question.id, chosenIndex: (q.correct_index + 1) % 3 });
    expect(res.status).toBe(200);
    question = res.body.nextQuestion || res.body.question;
  }
  const after = await request(app).get(`/api/players/${id}/path`).set('Authorization', `Bearer ${parentToken}`);
  expect(after.body.modules[0].status).toBe('berjalan');
  expect(after.body.modules[1].status).toBe('terkunci');
  const locked = await request(app).post(`/api/quizzes/${second.id}/start`).set('Authorization', `Bearer ${parentToken}`).send({ playerId: id });
  expect(locked.status).toBe(403);
});

test('setiap modul punya 5 soal di tiap tingkat dan pilihan jawaban benar tidak selalu di depan', () => {
  const rows = db.prepare('SELECT module_id, difficulty, COUNT(*) AS n FROM questions GROUP BY module_id, difficulty').all();
  expect(rows.every((r) => r.n >= 5)).toBe(true);
  const positions = db.prepare('SELECT DISTINCT correct_index FROM questions').all().map((r) => r.correct_index);
  expect(positions.sort()).toEqual([0, 1, 2]);
});

test('kalau soal di tingkat target habis, dipilih tingkat terdekat', () => {
  const qs = [{ id: 'a', difficulty: 1 }, { id: 'b', difficulty: 2 }, { id: 'c', difficulty: 3 }];
  for (let i = 0; i < 20; i += 1) expect(selectQuestion(qs, 3, ['c']).id).toBe('b');
  expect(selectQuestion(qs, 1, ['a', 'b']).id).toBe('c');
});
