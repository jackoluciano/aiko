const fs = require('fs');
const path = require('path');

// Jalankan schema.sql, lalu tambahkan kolom baru ke basis data lama.
// CREATE TABLE IF NOT EXISTS tidak menambah kolom ke tabel yang sudah ada,
// jadi kolom min_grade ditambahkan sendiri kalau belum ada.
function applySchema(db) {
  db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  const columns = db.prepare('PRAGMA table_info(questions)').all().map((column) => column.name);
  if (!columns.includes('min_grade')) {
    db.exec('ALTER TABLE questions ADD COLUMN min_grade INTEGER NOT NULL DEFAULT 1 CHECK(min_grade BETWEEN 1 AND 6)');
  }
}

module.exports = { applySchema };
