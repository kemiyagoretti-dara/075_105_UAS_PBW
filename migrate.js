
const db = require('./src/config/db');

async function migrate() {
    try {
        const [tables] = await db.query('SHOW TABLES');

        const requiredTables = [
            'users',
            'categories',
            'products',
            'transactions',
            'transaction_details'
        ];

        const existingTables = tables.map(
            table => Object.values(table)[0]
        );

        for (const table of requiredTables) {
            if (!existingTables.includes(table)) {
                throw new Error(`Tabel ${table} belum tersedia`);
            }
        }

        console.log('Migration berhasil!');
        console.log('Semua 5 tabel utama sudah tersedia.');

    } catch (error) {
        console.error('Migration gagal:', error.message);
        process.exitCode = 1;
    } finally {
        await db.end();
    }
}

migrate();
