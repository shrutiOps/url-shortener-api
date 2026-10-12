const express = require('express')
const { deleteOne,updateOne , getOne } = require('../utils/handlerFactory');
const Url = require('../models/url');

const { protect, restrictTo } = require('../middleware/authMiddleware');
const {
    createShortUrl,
    redirectUrl,
    updateUrl
} = require('../controllers/urlController')

const router = express.Router()

router.post('/shorten', protect , createShortUrl)

router.get('/details/:shortCode', protect, getOne(Url))

router.post('/shorten', protect , createShortUrl)

router.get('/:shortCode', redirectUrl)

router.get('/details/:shortCode', protect, getOne(Url))

router.put('/:shortCode', protect, updateOne(Url))

router.delete(
    '/:shortCode',
    protect,
    restrictTo('admin'),
    deleteOne(Url)
);

module.exports = router
