const jwt = require('jsonwebtoken');
require('dotenv').config();

// Middleware to verify JWT token
const auth = (req, res, next) => {
  const authHeader = req.header('Authorization');

  if (!authHeader) {
    return res.status(401).send({ message: 'Access denied. No token provided' });
  }

  // ดึง token หลัง "Bearer "
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.userId = decoded.userId; 
    next();
  } catch (error) {
    return res.status(401).send({ message: 'Access denied. Invalid token' });
  }
};

module.exports = auth;
