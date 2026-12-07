const { setFlash } = require('./flash');

// Validasi req.body dengan Joi SEBELUM menyentuh database.
// Kalau gagal: simpan pesan error + isian lama, lalu redirect ke halaman form.
// redirectTo bisa berupa string atau fungsi (req) => string
module.exports = (schema, redirectTo) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((d) => d.message).join(' ');
    setFlash(req, 'danger', message, req.body);
    const target = typeof redirectTo === 'function' ? redirectTo(req) : redirectTo;
    return res.redirect(target);
  }

  req.body = value;
  next();
};