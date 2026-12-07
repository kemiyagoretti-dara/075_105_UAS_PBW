const categoryService = require('../services/categoryService');
const { setFlash } = require('../middleware/flash');

exports.index = async (req, res) => {
  const categories = await categoryService.getAll();
  res.render('admin/categories', { title: 'Kategori', categories });
};

exports.create = async (req, res) => {
  try {
    await categoryService.create(req.body.name);
    setFlash(req, 'success', 'Kategori berhasil ditambahkan.');
  } catch (err) {
    if (err.code !== 'DUPLICATE') throw err;
    setFlash(req, 'danger', err.message, req.body);
  }
  res.redirect('/admin/categories');
};

exports.showEdit = async (req, res) => {
  const category = await categoryService.getById(req.params.id);
  if (!category) {
    return res.status(404).render('error', {
      title: '404',
      message: 'Kategori tidak ditemukan.',
    });
  }
  res.render('admin/category_edit', { title: 'Edit Kategori', category });
};

exports.update = async (req, res) => {
  try {
    const ok = await categoryService.update(req.params.id, req.body.name);
    setFlash(
      req,
      ok ? 'success' : 'danger',
      ok ? 'Kategori berhasil diperbarui.' : 'Kategori tidak ditemukan.'
    );
  } catch (err) {
    if (err.code !== 'DUPLICATE') throw err;
    setFlash(req, 'danger', err.message, req.body);
    return res.redirect(`/admin/categories/${req.params.id}/edit`);
  }
  res.redirect('/admin/categories');
};

exports.remove = async (req, res) => {
  const ok = await categoryService.remove(req.params.id);
  setFlash(
    req,
    ok ? 'success' : 'danger',
    ok ? 'Kategori dihapus. Produk di kategori ini menjadi tanpa kategori.' : 'Kategori tidak ditemukan.'
  );
  res.redirect('/admin/categories');
};