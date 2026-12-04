
const db = require('./src/config/db');

async function testConnection() {
    try {
        const connection = await db.getConnection();

        console.log('Koneksi database berhasil!');
        
        connection.release();
        await db.end();
    } catch (error) {
    console.error('Koneksi database gagal!');
    console.error(error);
}
}

testConnection();
