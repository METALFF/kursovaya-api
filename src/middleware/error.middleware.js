
import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        const error = new Error("JWT_SECRET не задан");
        error.status = 500;
        return next(error);
    }

    try {
        const decoded = jwt.verify(token, secret);

        req.user = {
            id: decoded.id,
            role: decoded.role
        };

        next();
    } catch (error) {
        if (
            error instanceof jwt.TokenExpiredError ||
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.NotBeforeError
        ) {
            return res.status(401).json({
                message: "Недействительный или просроченный токен"
            });
        }

        next(error);
    }
}