const Joi = require('joi');

// Dipakai dengan router.param('id', validateId)
// Memastikan :id berupa bilangan bulat positif
module.exports = (req, res, next, val) => {
  const { error } = Joi.number().integer().positive().validate(val);
  if (error) {
    return res.status(404).render('error', {
      title: '404',
      message: 'Data tidak ditemukan.',
    });
  }
  next();
};