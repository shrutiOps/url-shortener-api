exports.deleteOne = Model => async (req, res, next) => {
    try {
        const doc = await Model.findOneAndDelete({
            shortCode: req.params.shortCode,
            user: req.user._id
        });

        if (!doc) {
            return res.status(404).json({
                status: 'fail',
                message: 'Short URL not found'
            });
        }

        res.status(204).send();

    } catch (err) {
        next(err);
    }
};

exports.createOne = (Model, prepareData, sendResponse) => async (req, res, next) => {
    try {
        const data = prepareData ? prepareData(req) : req.body;

        const doc = await Model.create(data);

        if (sendResponse) {
            return sendResponse(doc, req, res);
        }

        res.status(201).json({
            status: 'success',
            data: {
                data: doc
            }
        });

    } catch (err) {
        next(err);
    }
};

exports.updateOne = Model => async (req, res, next) => {
    try {
        const doc = await Model.findOneAndUpdate(
            {
                shortCode: req.params.shortCode,
                user: req.user._id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!doc) {
            return res.status(404).json({
                status: 'fail',
                message: 'Short URL not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                data: doc
            }
        });

    } catch (err) {
        next(err);
    }
};

exports.getOne = Model => async (req, res, next) => {
    try {
        const doc = await Model.findOne({
            shortCode: req.params.shortCode,
            user: req.user._id
        });

        if (!doc) {
            return res.status(404).json({
                status: 'fail',
                message: 'Short URL not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                data: doc
            }
        });

    } catch (err) {
        next(err);
    }
};