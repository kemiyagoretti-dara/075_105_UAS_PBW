const productService = require('../services/productService');
const { setFlash } = require('../middleware/flash');

exports.index = async (req, res) => {
  const products = await productService.getAllByStock();
  res.render('admin/stock', {
    title: 'Manajemen Stok',
    products,
    lowStock: productService.LOW_STOCK,
  });
};

exports.update = async (req, res) => {
  const ok = await productService.updateStock(req.params.id, req.body.stock);
  setFlash(
    req,
    ok ? 'success' : 'danger',
    ok ? 'Stok berhasil diperbarui.' : 'Produk tidak ditemukan.'
  );
  res.redirect('/admin/stock');
};