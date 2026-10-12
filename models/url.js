const mongoose = require('mongoose')
const validator = require('validator')

const urlSchema = new mongoose.Schema({
    originalUrl: {
        type: String,
        required: [true, 'Original URL is required'],
        trim: true,
        validate: {
            validator: validator.isURL,
            message: 'Please enter a valid URL'
        }
    },

    shortCode: {
        type: String,
        required: [true, 'Short code is required'],
        unique: true,
        minlength: 6,
        maxlength: 6
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
})

urlSchema.index({ user: 1 })
module.exports = mongoose.model('Url', urlSchema)