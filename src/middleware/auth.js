const jwt = require("jsonwebtoken");

// SECURITY: duplicated hardcoded secret (should be env var)
const JWT_SECRET = "super-secret-key-123";

function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header) {
      return res.status(401).json({ error: "No token provided" });
    }

    // LOGIC: not checking Bearer prefix properly
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // SECURITY: leaking error details
    res.status(401).json({ error: "Invalid token", details: err.message });
  }
}

module.exports = { authenticate };
