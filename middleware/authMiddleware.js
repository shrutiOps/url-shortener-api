const jwt = require('jsonwebtoken');
const User = require('../models/user');

exports.loadUser = async (req, res, next) => {
    const token = req.cookies.jwt;

    if (!token) {
        res.locals.user = null;
        return next();
    }

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        if (err instanceof jwt.JsonWebTokenError) {
            res.locals.user = null;
            return next();
        }

        return next(err);
    }

    try {
        res.locals.user = await User.findById(decoded.id);
        return next();
    } catch (err) {
        return next(err);
    }
};

exports.protect = async (req, res, next) => {
    try {
        // 1. Get token from Authorization header
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }
        if (!token && req.cookies.jwt) {
             token = req.cookies.jwt;
        }
        // 2. Check if token exists
        if (!token) {
            return res.status(401).json({
                status: 'fail',
                message: 'You are not logged in'
            });
        }

        // 3. Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            if (err instanceof jwt.JsonWebTokenError) {
                return res.status(401).json({
                    status: 'fail',
                    message: 'Invalid or expired token'
                });
            }

            return next(err);
        }

        // 4. Find the user
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                status: 'fail',
                message: 'User no longer exists'
            });
        }

        // 5. Put user on request
        req.user = user;
        res.locals.user = user;

        // 6. Continue to the next middleware/controller
        return next();
    } catch (err) {
        return next(err);
    }
};

exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                status: 'fail',
                message: 'You do not have permission to perform this action'
            });
        }

        next();
    };
};