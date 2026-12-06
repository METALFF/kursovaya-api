export function errorMiddleware(error, req, res, next) {
    console.error(error);
    const status = error.status || 500;
    res.status(status).json({
        message: error.message || "Внутренняя ошибка сервера"
    });
}