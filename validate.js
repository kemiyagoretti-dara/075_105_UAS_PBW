// Validasi req.body dengan Joi SEBELUM menyentuh database
module.exports = (schema, view, title) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((d) => d.message).join(' ');
    return res.status(400).render(view, { title, error: message, success: null });
  }

  req.body = value;
  next();
};