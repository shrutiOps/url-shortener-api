const User = require('../models/user');
const bcrypt = require('bcryptjs');
const signToken = require('../utils/token');

exports.signup = async (req, res) => {
    const { name, email, password, passwordConfirm } = req.body;

    const newUser = await User.create({
    name,
    email,
    password,
    passwordConfirm
});

// Hide password before sending response
newUser.password = undefined;

if (req.is('application/x-www-form-urlencoded')) {
    return res.redirect('/login');
}

res.status(201).json({
    status: 'success',
    data: {
        user: newUser
    }
});
};


exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: 'fail',
                message: 'Please provide email and password'
            });
        }

        const user = await User.findOne({ email }).select('+password');

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                status: 'fail',
                message: 'Incorrect email or password'
            });
        }

        const token = signToken(user._id);

        res.cookie('jwt', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 90 * 24 * 60 * 60 * 1000
        });

        // Browser form: open the dashboard
        if (req.is('application/x-www-form-urlencoded')) {
            return res.redirect('/dashboard');
        }

        // Postman/API: return JSON
        res.status(200).json({
            status: 'success',
            token
        });

    } catch (err) {
        next(err);
    }
};

exports.updateMe = async (req, res, next) => {
    try {
        const { name, email } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            { name, email },
            {
                new: true,
                runValidators: true,
                select: '-password'
            }
        );

        res.status(200).json({
            status: 'success',
            data: {
                user: updatedUser
            }
        });

    } catch (err) {
        next(err);
    }
};

exports.updatePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword, passwordConfirm } = req.body;

        // 1. Get current user with password
        const user = await User.findById(req.user._id).select('+password');

        // 2. Check current password
        if (!(await bcrypt.compare(currentPassword, user.password))) {
            return res.status(401).json({
                status: 'fail',
                message: 'Your current password is incorrect'
            });
        }

        // 3. Update password
        user.password = newPassword;
        user.passwordConfirm = passwordConfirm;

        // 4. Save → pre('save') hashes the password
        await user.save();

        res.status(200).json({
            status: 'success',
            message: 'Password updated successfully'
        });

    } catch (err) {
        next(err);
    }
};

exports.deleteMe = async (req, res, next) => {
    try {
        await User.findByIdAndDelete(req.user._id);

        res.status(204).send();
    } catch (err) {
        next(err);
    }
};

exports.getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).select('-password');

        res.status(200).json({
            status: 'success',
            data: {
                user
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.logout = (req, res) => {
    res.clearCookie('jwt', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    res.redirect('/login');
};