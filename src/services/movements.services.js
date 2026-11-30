import prisma from "../config/prisma.js";

export async function getMovements() {
    const movement = await prisma.stockMovement.findMany({
        include: {
            product: true,
            user: {
                select: {
                    id: true,
                    name: true,
                    role: true
                }
            },
            supplyItem: true  
        }
    });
    return movement;
}

export async function getMovementsById(id) {
    const movement = await prisma.stockMovement.findUnique({
        where: { id },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    role: true
                }
            },
            product: true,
            supplyItem: true
        }
    });
    return movement;
}

export async function getMovementsByProductId(productId) {
    const movement = await prisma.stockMovement.findMany({
        where: {
            productId: Number(productId)
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    return movement;
}