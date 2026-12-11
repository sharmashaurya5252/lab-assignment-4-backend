
const { extractToken, verifyToken } = require('../utils/token');

function protect(req, res, next) {
  const token = extractToken(req.headers);

  console.log("TOKEN RECEIVED:", !!token);
  console.log("JWT SECRET LOADED:", !!process.env.JWT_SECRET);

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  try {
    const decoded = verifyToken(token);
    console.log("DECODED USER:", decoded);

    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.name, err.message);
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Access denied: insufficient role'
      });
    }
    next();
  };
}

module.exports = { protect, authorizeRoles };
