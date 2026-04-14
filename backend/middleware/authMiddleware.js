const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(403).json({ message: 'No token provided' });

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        return res.status(401).json({ message: 'Invalid token format. Format is "Bearer <token>"' });
    }

    const bearerToken = parts[1];
    jwt.verify(bearerToken, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            console.error('JWT Verification Error:', err.message);
            return res.status(401).json({ message: 'Unauthorized', error: err.message });
        }
        req.user = decoded;
        next();
    });
};

const isAdmin = (req, res, next) => {
    console.log('Checking admin role:', req.user);
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Require Admin Role', user: req.user });
    }
    next();
};

module.exports = { verifyToken, isAdmin };
