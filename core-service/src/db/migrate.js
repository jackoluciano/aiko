const db = require('./index');
const { applySchema } = require('./apply-schema');

try {
  applySchema(db);
  process.stdout.write('Migrasi database selesai\n');
} finally {
  db.close();
}
