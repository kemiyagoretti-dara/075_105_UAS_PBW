const authService = require('../services/authService');

exports.showLogin = (req, res) => {
  res.render('auth/login', {
    title: 'Login',
    error: null,
    success: req.query.registered ? 'Registrasi berhasil, silakan login.' : null,
  });
};

exports.showRegister = (req, res) => {
  res.render('auth/register', { title: 'Register', error: null });
};

exports.register = async (req, res) => {
  try {
    await authService.register(req.body);
    res.redirect('/login?registered=1');
  } catch (err) {
    if (err.code === 'DUPLICATE') {
      return res.status(409).render('auth/register', {
        title: 'Register',
        error: err.message,
      });
    }
    throw err; // diteruskan ke error handler pusat
  }
};

exports.login = async (req, res, next) => {
  const user = await authService.login(req.body.username, req.body.password);

  if (!user) {
    return res.status(401).render('auth/login', {
      title: 'Login',
      error: 'Username atau password salah.',
      success: null,
    });
  }

  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.user = user;
    res.redirect(user.role === 'admin' ? '/admin' : '/kasir');
  });
};

exports.logout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
};