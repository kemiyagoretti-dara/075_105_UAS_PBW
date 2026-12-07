// Pesan sekali tampil (flash) yang disimpan di session

// Pindahkan pesan dari session ke res.locals supaya terbaca oleh view
exports.flashLocals = (req, res, next) => {
  res.locals.flash = req.session.flash || null;
  res.locals.old = req.session.old || null;
  delete req.session.flash;
  delete req.session.old;
  next();
};

// Simpan pesan (dan isian form lama) sebelum redirect
exports.setFlash = (req, type, message, old = null) => {
  req.session.flash = { type, message };
  req.session.old = old;
};