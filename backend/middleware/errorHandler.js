const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.statusCode || err.status;
    const statusCode =
        Number.isInteger(status) && status >= 400 && status <= 599
            ? status
            : err.name === "ValidationError"
                ? 400
                : 500;

    if (statusCode >= 500) {
        console.error(err.message);
    }

    const message = statusCode >= 500
        ? "Internal server error"
        : err.name === "ValidationError"
            ? "Invalid request data"
            : err.message;

    return res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorHandler;
