const errorHandler = (err, req, res, next) => {
    // If status code is 200 (success) but we have an error, default to 500
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    console.error(`Error: ${err.message}`);

    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
};

module.exports = errorHandler;
