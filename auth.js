// Harus sudah login
exports.isLoggedIn = (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');
  next();
};

// Hanya untuk yang BELUM login (halaman login/register)
exports.isGuest = (req, res, next) => {
  if (req.session.user) {
    return res.redirect(req.session.user.role === 'admin' ? '/admin' : '/kasir');
  }
  next();
};

// RBAC: batasi akses berdasarkan role
exports.allowRoles = (...roles) => (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');

  if (!roles.includes(req.session.user.role)) {
    return res.status(403).render('error', {
      title: '403',
      message: 'Kamu tidak punya akses ke halaman ini.',
    });
  }
  next();
};