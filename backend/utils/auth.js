const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'noface-secret-key-change-in-production';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(404).json({ error: 'Not found' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(404).json({ error: 'Not found' });
  }
};

module.exports = { authMiddleware, JWT_SECRET };
