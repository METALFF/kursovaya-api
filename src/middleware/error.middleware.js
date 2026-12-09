
export function errorMiddleware(error, req, res, next) {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    let status = error.status || 500;
    let message = error.message || "Внутренняя ошибка сервера";

    if (error.code === "P2002") {
        status = 409;
        message = "Такая запись уже существует";
    }

    if (error.code === "P2025") {
        status = 404;
        message = "Запись не найдена";
    }

    if (status >= 500) {
        message = "Внутренняя ошибка сервера";
    }

    return res.status(status).json({ message });
}
