
const express = require('express');
const { deleteOne, updateOne, getOne } = require('../utils/handlerFactory');
const Url = require('../models/url');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const {
    createShortUrl,
    redirectUrl,
    updateUrl,
    deleteUrl
} = require('../controllers/urlController');

const router = express.Router();

// Protected dashboard
router.get('/dashboard', protect, async (req, res, next) => {
    try {
        const urls = await Url.find({ user: req.user._id }).sort({ _id: -1 });

        res.render('dashboard', {
    title: 'My Dashboard',
    urls,
    shortUrl: req.query.shortUrl || null,
    user: req.user
});
    } catch (err) {
        next(err);
    }
});

// Create short URL
router.post('/shorten', protect, createShortUrl);

// Get URL details
router.get('/details/:shortCode', protect, getOne(Url));

// Update URL
router.put('/:shortCode', protect, updateOne(Url));
router.post('/edit/:shortCode', protect, updateUrl);
// API delete route
router.delete('/:shortCode', protect, deleteOne(Url));

// Browser delete route
router.post('/delete/:shortCode', protect, deleteUrl);

// Redirect short URL (keep last)
router.get('/:shortCode', redirectUrl);
module.exports = router;
