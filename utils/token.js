const jwt = require('jsonwebtoken');


function generateToken(user) {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET,                                      
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }            
  );
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}


function extractToken(headers) {
  const authHeader = headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }


  const cookieHeader = headers.cookie;
  if (cookieHeader) {
    
    const cookies = cookieHeader.split(';');
    for (const cookie of cookies) {
      const [name, ...rest] = cookie.trim().split('=');
      if (name === 'token') {
        return rest.join('='); 
      }
    }
  }


  return null;
}

module.exports = { generateToken, verifyToken, extractToken };
