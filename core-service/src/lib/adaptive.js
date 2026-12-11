// Satu kuis berisi 6 soal yang dipilih dari bank 15 soal per modul (5 soal per tingkat),
// jadi soal yang keluar benar-benar bergantung pada jawaban anak.
const QUIZ_LENGTH = 6;

// Tingkat kesulitan soal pertama menurut kelas: kelas 1-2 mulai dari soal mudah,
// kelas 3-4 sedang, kelas 5-6 sulit. Setelah itu kuis menyesuaikan jawaban anak.
function startDifficulty(grade) {
  if (grade <= 2) return 1;
  if (grade <= 4) return 2;
  return 3;
}

function nextDifficulty(current, isCorrect) {
  return isCorrect
    ? Math.min(3, current + 1)
    : Math.max(1, current - 1);
}

// Pilih soal yang belum dipakai dengan tingkat paling dekat ke target.
// Kalau soal di tingkat target habis, ambil tingkat terdekat (bukan acak dari semua),
// supaya anak yang sedang di tingkat sulit tidak tiba-tiba mendapat soal paling mudah.
function selectQuestion(questions, targetDifficulty, usedIds = []) {
  const unused = questions.filter((question) => !usedIds.includes(question.id));
  if (!unused.length) return null;
  const distance = (question) => Math.abs(question.difficulty - targetDifficulty);
  const nearest = Math.min(...unused.map(distance));
  const pool = unused.filter((question) => distance(question) === nearest);
  return pool[Math.floor(Math.random() * pool.length)];
}

function quizScore(answerRows) {
  const weights = { 1: 1, 2: 2, 3: 3 };
  let earned = 0;
  let max = 0;
  for (const answer of answerRows) {
    max += weights[answer.difficulty] || 1;
    if (answer.is_correct) earned += weights[answer.difficulty] || 1;
  }
  const score = max ? Math.round(100 * earned / max) : 0;
  return { score, passed: score >= 70 };
}

module.exports = { QUIZ_LENGTH, startDifficulty, nextDifficulty, selectQuestion, quizScore };
