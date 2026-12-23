module.exports = (req, res, next) => {
  const body = req.body ?? {};
  const fields = ['name', 'email', 'professionalTitle', 'biography'];

  for (const field of fields) {
    if (typeof body[field] !== 'string' || !body[field].trim()) {
      return res.status(400).json({ error: `${field} is required` });
    }
  }
  next();
};