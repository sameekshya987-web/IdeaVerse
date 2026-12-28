const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.statusCode || err.status;

    const statusCode =
        Number.isInteger(status) && status >= 400 && status <= 599
            ? status
            : 500;

    console.error(err.message);

    res.status(statusCode).json({
        success: false,
        message: statusCode >= 500
            ? "Internal server error"
            : err.message
    });
};

export default errorHandler;