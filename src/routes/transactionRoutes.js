
const express = require('express');
const router = express.Router();

const CartController = require('../controllers/cartController');

// Dashboard kasir
router.get('/', (req, res) => {
    res.render('kasir/dashboard');
});

//Route untuk menampilkan halaman keranjang
// Menambahkan produk ke keranjang
router.post('/keranjang/tambah/:id', CartController.addToCart);

// Mengubah jumlah produk dalam keranjang
router.post('/keranjang/update/:id', CartController.updateCart);

// Menghapus produk dari keranjang
router.post('/keranjang/hapus/:id', CartController.removeFromCart);
// Menampilkan halaman keranjang
router.get('/keranjang', CartController.showCart);


const TransactionController = require('../controllers/transactionController');
const { checkoutSchema } = require('../schemas/transactionSchema');



// Proses checkout dengan validasi Joi
router.post('/checkout', (req, res, next) => {
    const { error } = checkoutSchema.validate(req.body);

    if (error) {
        return res.status(400).send(error.details[0].message);
    }

    next();
}, TransactionController.checkout);

// Menampilkan struk
router.get('/struk/:id', TransactionController.showReceipt);

module.exports = router;
