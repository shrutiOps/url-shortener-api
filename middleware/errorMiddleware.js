const globalErrorHandler = (err, req, res, next) => {

    err.statusCode = err.statusCode || 500
    err.status = err.status || 'error'

    if (err.code === 11000) {
        err.statusCode = 400
        err.status = 'fail'
        err.message = 'Email already exists. Please use another email'
    }

    if (err.name === 'ValidationError') {
        err.statusCode = 400
        err.status = 'fail'

        const errors = Object.values(err.errors).map(el => el.message)

        err.message = errors.join('. ')
    }

    if (process.env.NODE_ENV === 'development') {

        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
            stack: err.stack
        })

    } else {

        res.status(err.statusCode).json({
            status: err.status,
            message: err.message
        })

    }

}

module.exports = globalErrorHandler