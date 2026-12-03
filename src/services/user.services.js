import prisma from "../config/prisma.js";

export async function getUsers() {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
    if (!users) {
        throw new Error("Ошибка загрузки пользователей");
    }
    return users;
}