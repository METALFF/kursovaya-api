import { Prisma } from "../generated/prisma/client.js";
import jwt from "jsonwebtoken";

export function errorMiddleware(error, req, res, next) {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    let status = error.status || error.statusCode || 500;
    let message = error.message || "Internal Server Error";

    if (
        error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError ||
        error instanceof jwt.NotBeforeError
    ) {
        status = 401;
        message = "Недействительный или просроченный токен";
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
            case "P2002":
                status = 409;
                message = "Такая запись уже существует";
                break;

            case "P2025":
                status = 404;
                message = "Запись не найдена";
                break;

            case "P2003":
                status = 400;
                message = "Нарушена связь между записями";
                break;

            default:
                status = 500;
                message = "Ошибка базы данных";
        }
    }

    if (error instanceof Prisma.PrismaClientValidationError) {
        status = 400;
        message = "Некорректные данные для запроса";
    }

    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        status = 400;
        message = "Некорректный JSON";
    }

    return res.status(status).json({
        success: false,
        message
    });
}
