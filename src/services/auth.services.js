import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function loginUser({ email, password }) {
    const user = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (!user) {
        const error = new Error("Неверный email или пароль");
        error.status = 401;
        throw error;
    }
    if (!user.isActive) {
        const error = new Error("Аккаунт неактивен");
        error.status = 401;
        throw error;
    }
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
       const error = new Error("Неверный email или пароль");
       error.status = 401;
       throw error;
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
}

export async function meUsers(userId) {
    const users = await prisma.user.findUnique({
        where: {
            id: Number(userId)
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
    if (!users) {
        throw new Error("Пользователь не найден");
    }

    return users;
}