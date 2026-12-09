import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

export async function getUsers() {
    const users = await prisma.user.findMany({
        where: {
            isActive: true
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
    
    return users;
}

export async function createUser({name, email, password, role}, currentUser) {
    if(currentUser?.role !== "ADMIN") {
        const error = new Error("Недостаточно прав");
        error.status = 403;
        throw error;
    }
    const register = await prisma.user.findUnique({
        where: {
            email
        }
    });
    if (register) {
        const error = new Error("Пользователь уже существует");
        error.status = 409;
        throw error;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            name,
            email,
            passwordHash,
            role
        }, 
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true
        }
    });
    return user;
}

export async function updateUser(id, data, currentUser) {
    const { name, email, password, role } = data;

    if (currentUser?.role !== "ADMIN") {
        const error = new Error("Недостаточно прав");
        error.status = 403;
        throw error;
    }

    const user = await prisma.user.findUnique({
        where: { id: Number(id) }
    });

    if (!user) {
        const error = new Error("Пользователь не найден");
        error.status = 404;
        throw error;
    }

    const updateData = {};

    if (name !== undefined) {
        updateData.name = name;
    }

    if (email !== undefined) {
        const normalizedEmail = email.trim().toLowerCase();

        const existingEmail = await prisma.user.findUnique({
            where: { email: normalizedEmail }
        });

        if (existingEmail && existingEmail.id !== user.id) {
            const error = new Error("Почта уже занята");
            error.status = 409;
            throw error;
        }

        updateData.email = normalizedEmail;
    }

    if (role !== undefined) {
        updateData.role = role;
    }

    if (password !== undefined) {
        updateData.passwordHash = await bcrypt.hash(password, 10);
    }

    if (Object.keys(updateData).length === 0) {
        const error = new Error("Нет данных для обновления");
        error.status = 400;
        throw error;
    }

    return await prisma.user.update({
        where: { id: Number(id) },
        data: updateData,
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true
        }
    });
}

export async function archiveUser(id, currentUser) {
    if (currentUser?.role !== "ADMIN") {
        const error = new Error("Недостаточно прав");
        error.status = 403;
        throw error;
    }

    const user = await prisma.user.findUnique({
        where: { id: Number(id) }
    });

    if (!user) {
        const error = new Error("Пользователь не найден");
        error.status = 404;
        throw error;
    }

    if (!user.isActive) {
        const error = new Error("Пользователь уже в архиве");
        error.status = 409;
        throw error;
    }

    if (user.id === currentUser.id) {
        const error = new Error("Нельзя архивировать самого себя");
        error.status = 403;
        throw error;
    }

    return await prisma.user.update({
        where: { id: Number(id) },
        data: { isActive: false },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true
        }
    });
}

export async function restoreUser(id, currentUser) {
    if (currentUser?.role !== "ADMIN") {
        const error = new Error("Недостаточно прав");
        error.status = 403;
        throw error;
    }

    const user = await prisma.user.findUnique({
        where: { id: Number(id) }
    });

    if (!user) {
        const error = new Error("Пользователь не найден");
        error.status = 404;
        throw error;
    }

    if (user.isActive) {
        const error = new Error("Пользователь уже активен");
        error.status = 409;
        throw error;
    }

    return await prisma.user.update({
        where: { id: Number(id) },
        data: { isActive: true },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true
        }
    });
}

export async function getArchivedUsers() {
    return await prisma.user.findMany({
        where: { isActive: false },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true
        }
    });
}