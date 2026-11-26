const Url = require('../models/url')
const { createOne } = require('../utils/handlerFactory')
const redirectUrl = async (req, res) => {
    const { shortCode } = req.params

    const url = await Url.findOne({
        shortCode: shortCode
    })

    if (!url) {
        return res.status(404).send('Short URL not found')
    }

    res.redirect(url.originalUrl)
}


const updateUrl = async (req, res, next) => {
    try {
        const { shortCode } = req.params;
        const { url } = req.body;

        if (!url) {
            return res.status(400).send('New URL is required');
        }

        const updatedUrl = await Url.findOneAndUpdate(
            {
                shortCode,
                user: req.user._id
            },
            { originalUrl: url },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUrl) {
            return res.status(404).send('Short URL not found');
        }

        res.redirect('/dashboard');
    } catch (err) {
        next(err);
    }
};

const deleteUrl = async (req, res, next) => {
    try {
        const deletedUrl = await Url.findOneAndDelete({
            shortCode: req.params.shortCode,
            user: req.user._id
        });

        if (!deletedUrl) {
            return res.status(404).send('Short URL not found');
        }

        res.redirect('/dashboard');
    } catch (err) {
        next(err);
    }
};


const createShortUrl = createOne(
    Url,
    (req) => {
        const { url } = req.body;

        if (!url) {
            throw new Error('URL is required');
        }

        return {
            originalUrl: url,
            shortCode: Math.random().toString(36).substring(2, 8),
            user: req.user._id
        };
    },
    (doc, req, res) => {
        const shortUrl = `http://localhost:3000/${doc.shortCode}`;

        if (req.is('application/x-www-form-urlencoded')) {
            return res.redirect(`/dashboard?shortUrl=${encodeURIComponent(shortUrl)}`);
        }

        res.status(201).json({ shortUrl });
    }
);

module.exports = {
    createShortUrl,
    redirectUrl,
    updateUrl,
    deleteUrl
};