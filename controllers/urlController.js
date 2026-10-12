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

const updateUrl = async (req, res) => {
    const { shortCode } = req.params
    const { url } = req.body

    if (!url) {
        return res.status(400).send('New URL is required')
    }

    const updatedUrl = await Url.findOneAndUpdate(
        {   shortCode: shortCode ,
            user: req.user._id
        },
        { originalUrl: url }
    )

    if (!updatedUrl) {
        return res.status(404).send('Short URL not found')
    }

    res.send('URL updated successfully')
}

const prepareUrlData = (req) => {
    const { url } = req.body;

    return {
        originalUrl: url,
        shortCode: Math.random().toString(36).substring(2, 8),
        user: req.user._id
    };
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
        res.status(201).json({
            shortUrl: `http://localhost:3000/${doc.shortCode}`
        });
    }
);

module.exports = {
    createShortUrl,
    redirectUrl,
    updateUrl
}