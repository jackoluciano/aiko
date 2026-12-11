const db = require('../db');

// Semua modul aktif terbuka untuk semua kelas, berurutan sesuai posisi:
// modul pertama langsung bisa dikerjakan, modul berikutnya terbuka setelah
// semua modul sebelumnya lulus. Kelas anak hanya menentukan tingkat kesulitan awal soal
// (lihat startDifficulty di lib/adaptive.js).
//
// syncPlayerModules melengkapi baris player_modules yang belum ada. Ini juga
// memperbaiki profil lama yang dibuat saat modul masih disaring per kelas,
// tanpa mengubah modul yang sudah berjalan atau selesai.
function syncPlayerModules(playerId) {
  const modules = db.prepare('SELECT id FROM modules WHERE is_active=1 ORDER BY position').all();
  const rows = db.prepare('SELECT module_id, status FROM player_modules WHERE player_id=?').all(playerId);
  const existing = new Map(rows.map((row) => [row.module_id, row.status]));
  const insert = db.prepare('INSERT OR IGNORE INTO player_modules (player_id,module_id,status,best_score) VALUES (?,?,?,0)');
  const setStatus = db.prepare('UPDATE player_modules SET status=? WHERE player_id=? AND module_id=?');
  const abandon = db.prepare("UPDATE quiz_sessions SET status='abandoned' WHERE player_id=? AND module_id=? AND status='active'");

  db.transaction(() => {
    // Sebuah modul hanya boleh terbuka kalau SEMUA modul sebelumnya sudah lulus.
    // Modul yang sudah selesai tetap selesai (riwayat tidak dihapus), tetapi modul
    // berjalan yang modul sebelumnya belum lulus dikunci lagi. Ini menutup celah
    // profil lama yang punya beberapa modul terbuka sekaligus.
    let allPreviousDone = true;
    modules.forEach((module) => {
      let status = existing.get(module.id);
      if (status === undefined) {
        status = allPreviousDone ? 'berjalan' : 'terkunci';
        insert.run(playerId, module.id, status);
      } else if (status === 'terkunci' && allPreviousDone) {
        setStatus.run('berjalan', playerId, module.id);
        status = 'berjalan';
      } else if (status === 'berjalan' && !allPreviousDone) {
        setStatus.run('terkunci', playerId, module.id);
        abandon.run(playerId, module.id);
        status = 'terkunci';
      }
      allPreviousDone = allPreviousDone && status === 'selesai';
    });
  })();
}

module.exports = { syncPlayerModules };
