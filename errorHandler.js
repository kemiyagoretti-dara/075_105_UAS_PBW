exports.notFound = (req, res) => {
  res.status(404).render('error', {
    title: '404',
    message: 'Halaman tidak ditemukan.',
  });
};

// Penanganan error terpusat (harus 4 parameter)
exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);

  res.status(err.status || 500).render('error', {
    title: 'Error',
    message: 'Terjadi kesalahan pada server.',
  });
};