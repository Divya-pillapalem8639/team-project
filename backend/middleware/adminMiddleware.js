const adminMiddleware = (req, res, next) => {
  // authMiddleware must run before this — req.user already set
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access only.' });
  }
  next();
};

module.exports = adminMiddleware;
