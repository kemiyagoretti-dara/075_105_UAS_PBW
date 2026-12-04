
const TransactionService = require('../services/transactionService');

const TransactionController = {
    // Proses checkout
    async checkout(req, res, next) {
        try {
            const userId = req.session.user.id;
            const cart = req.session.cart || [];

            const result = await TransactionService.createTransaction(
                userId,
                cart
            );

            // Kosongkan keranjang setelah transaksi berhasil
            req.session.cart = [];

            res.redirect(`/kasir/struk/${result.transactionId}`);

        } catch (error) {
            next(error);
        }
    },

    // Menampilkan struk pembayaran
    async showReceipt(req, res, next) {
        try {
            const transactionId = req.params.id;

            res.render('kasir/struk', {
                transactionId
            });

        } catch (error) {
            next(error);
        }
    }
};

module.exports = TransactionController;
