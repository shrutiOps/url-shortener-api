const express = require('express');

const {
    signup,
    login,
    updateMe,
    updatePassword,
    deleteMe, getMe
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.patch('/me', protect, updateMe);
router.patch('/updatePassword', protect, updatePassword);
router.delete('/me', protect, deleteMe);
router.get('/me', protect, getMe);
module.exports = router;