
const db = require('../config/db');

async function createTransaction(userId, cartItems) {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        if (!cartItems || cartItems.length === 0) {
            throw new Error('Keranjang belanja masih kosong');
        }

        let totalPrice = 0;
        const details = [];

        // Memeriksa produk dan stok
        for (const item of cartItems) {
            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity <= 0) {
                throw new Error('Jumlah produk tidak valid');
            }

            const [products] = await connection.execute(
                `SELECT id, name, price, stock
                 FROM products
                 WHERE id = ?
                 FOR UPDATE`,
                [item.id]
            );

            if (products.length === 0) {
                throw new Error('Produk tidak ditemukan');
            }

            const product = products[0];

            if (product.stock < quantity) {
                throw new Error(`Stok ${product.name} tidak mencukupi`);
            }

            const price = Number(product.price);
            const subtotal = price * quantity;

            totalPrice += subtotal;

            details.push({
                productId: product.id,
                productName: product.name,
                quantity,
                price,
                subtotal
            });
        }

        // Menyimpan transaksi utama
        const [transaction] = await connection.execute(
            `INSERT INTO transactions (user_id, total_price)
             VALUES (?, ?)`,
            [userId, totalPrice]
        );

        const transactionId = transaction.insertId;

        // Menyimpan detail transaksi
        for (const item of details) {
            await connection.execute(
                `INSERT INTO transaction_details
                 (transaction_id, product_id, product_name, quantity, price, subtotal)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    transactionId,
                    item.productId,
                    item.productName,
                    item.quantity,
                    item.price,
                    item.subtotal
                ]
            );

            // Mengurangi stok produk
            const [result] = await connection.execute(
                `UPDATE products
                 SET stock = stock - ?
                 WHERE id = ? AND stock >= ?`,
                [item.quantity, item.productId, item.quantity]
            );

            if (result.affectedRows !== 1) {
                throw new Error(`Gagal memperbarui stok ${item.productName}`);
            }
        }

        await connection.commit();

        return {
            transactionId,
            totalPrice,
            details
        };

    } catch (error) {
        await connection.rollback();
        throw error;

    } finally {
        connection.release();
    }
}

module.exports = {
    createTransaction
};
