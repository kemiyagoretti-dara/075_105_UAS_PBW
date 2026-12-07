const productService = require('../services/productService');
const categoryService = require('../services/categoryService');
const { setFlash } = require('../middleware/flash');

function notFound(res) {
  return res.status(404).render('error', {
    title: '404',
    message: 'Produk tidak ditemukan.',
  });
}

exports.index = async (req, res) => {
  const products = await productService.getAll();
  res.render('admin/products', {
    title: 'Produk',
    products,
    lowStock: productService.LOW_STOCK,
  });
};

exports.showCreate = async (req, res) => {
  const categories = await categoryService.getAll();
  res.render('admin/product_form', {
    title: 'Tambah Produk',
    product: null,
    categories,
    formAction: '/admin/products',
  });
};

exports.create = async (req, res) => {
  try {
    await productService.create(req.body);
    setFlash(req, 'success', 'Produk berhasil ditambahkan.');
    res.redirect('/admin/products');
  } catch (err) {
    if (err.code !== 'BAD_CATEGORY') throw err;
    setFlash(req, 'danger', err.message, req.body);
    res.redirect('/admin/products/new');
  }
};

exports.showEdit = async (req, res) => {
  const product = await productService.getById(req.params.id);
  if (!product) return notFound(res);

  const categories = await categoryService.getAll();
  res.render('admin/product_form', {
    title: 'Edit Produk',
    product,
    categories,
    formAction: `/admin/products/${product.id}/edit`,
  });
};

exports.update = async (req, res) => {
  try {
    const ok = await productService.update(req.params.id, req.body);
    if (!ok) return notFound(res);
    setFlash(req, 'success', 'Produk berhasil diperbarui.');
    res.redirect('/admin/products');
  } catch (err) {
    if (err.code !== 'BAD_CATEGORY') throw err;
    setFlash(req, 'danger', err.message, req.body);
    res.redirect(`/admin/products/${req.params.id}/edit`);
  }
};

exports.remove = async (req, res) => {
  const ok = await productService.remove(req.params.id);
  setFlash(
    req,
    ok ? 'success' : 'danger',
    ok ? 'Produk berhasil dihapus.' : 'Produk tidak ditemukan.'
  );
  res.redirect('/admin/products');
};