
const db = require('../config/db');

const CartController = {

    // Menampilkan isi keranjang
    showCart(req, res) {
        const cart = req.session.cart || [];

        let total = 0;

        cart.forEach(item => {
            item.subtotal = Number(item.price) * Number(item.quantity);
            total += item.subtotal;
        });

        res.render('kasir/keranjang', {
            cart,
            total
        });
    },

    // Menambahkan produk ke keranjang
    async addToCart(req, res, next) {
        try {
            const productId = Number(req.params.id);

            const [products] = await db.execute(
                `SELECT id, name, price, stock
                 FROM products
                 WHERE id = ?`,
                [productId]
            );

            if (products.length === 0) {
                return res.status(404).send('Produk tidak ditemukan');
            }

            const product = products[0];

            if (product.stock <= 0) {
                return res.status(400).send('Stok produk habis');
            }

            if (!req.session.cart) {
                req.session.cart = [];
            }

            const existingItem = req.session.cart.find(
                item => item.id === product.id
            );

            if (existingItem) {
                if (existingItem.quantity >= product.stock) {
                    return res.status(400).send('Stok tidak mencukupi');
                }

                existingItem.quantity += 1;
            } else {
                req.session.cart.push({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    quantity: 1
                });
            }

            res.redirect('/kasir/keranjang');

        } catch (error) {
            next(error);
        }
    },

    // Mengubah jumlah produk
    async updateCart(req, res, next) {
        try {
            const productId = Number(req.params.id);
            const quantity = Number(req.body.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).send('Jumlah produk tidak valid');
            }

            const cart = req.session.cart || [];

            const item = cart.find(
                item => item.id === productId
            );

            if (!item) {
                return res.status(404).send('Produk tidak ada di keranjang');
            }

            const [products] = await db.execute(
                'SELECT stock FROM products WHERE id = ?',
                [productId]
            );

            if (products.length === 0) {
                return res.status(404).send('Produk tidak ditemukan');
            }

            if (quantity > products[0].stock) {
                return res.status(400).send('Jumlah melebihi stok tersedia');
            }

            item.quantity = quantity;

            res.redirect('/kasir/keranjang');

        } catch (error) {
            next(error);
        }
    },

    // Menghapus produk dari keranjang
    removeFromCart(req, res) {
        const productId = Number(req.params.id);

        req.session.cart = (req.session.cart || []).filter(
            item => item.id !== productId
        );

        res.redirect('/kasir/keranjang');
    }

};

module.exports = CartController;
