const jwt = require('jsonwebtoken');

module.exports.authMiddleware = (req, res, next)=> {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, 'sachin');
    req.user = decoded; // { id, email, ... }
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}
