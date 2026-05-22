require('dotenv').config();

function adminAuth(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized. Invalid or missing admin token.' });
  }
  next();
}

module.exports = adminAuth;