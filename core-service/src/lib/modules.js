const db = require('../db');

// Semua modul aktif terbuka untuk semua kelas, berurutan sesuai posisi:
// modul pertama langsung bisa dikerjakan, modul berikutnya terbuka setelah
// modul sebelumnya lulus. Kelas anak hanya menentukan tingkat kesulitan awal soal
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
  const unlock = db.prepare("UPDATE player_modules SET status='berjalan' WHERE player_id=? AND module_id=? AND status='terkunci'");

  db.transaction(() => {
    let previousDone = true; // modul pertama selalu terbuka
    modules.forEach((module) => {
      let status = existing.get(module.id);
      if (status === undefined) {
        status = previousDone ? 'berjalan' : 'terkunci';
        insert.run(playerId, module.id, status);
      } else if (status === 'terkunci' && previousDone) {
        unlock.run(playerId, module.id);
        status = 'berjalan';
      }
      previousDone = status === 'selesai';
    });
  })();
}

module.exports = { syncPlayerModules };
