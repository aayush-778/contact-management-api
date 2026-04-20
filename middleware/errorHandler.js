const { constants } = require("../constants");
const errorHandler = (err,req,res,next) => {
    const statusCode = res.statusCode ? res.statusCode: 500;
    res.status(statusCode);
    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            return res.json({ 
                title: "Validation Failed",
                message: err.message, 
                stackTrace: err.stack
            });
            break;
        case constants.NOT_FOUND:
            return res.json({
                title: "Not Found",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        case constants.UNAUTHORIZED:
            return res.json({
                title: "Unauthorized access",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        case constants.FORBIDDEN:
            return res.json({
                title: "Forbidden",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        case constants.SERVER_ERROR:
            return res.json({
                title: "Server Error",
                message: err.message,
                stackTrace: err.stack
            });
        default:
            return res.json({
                title: "Server Error",
                message: err.message,
                stackTrace: err.stack
            });
    }
};

module.exports = errorHandler;
