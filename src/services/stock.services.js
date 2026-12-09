import prisma from "../config/prisma.js";

export async function getStock() {
    const stock = await prisma.product.findMany({
        where: {
            isActive: true
        },
        select: {
            id: true,
            name: true,
            sku: true,
            quantity: true,
            minStock: true
        }
    });
    return stock;
}

export async function getLowStock() {
    const lowstock = await prisma.product.findMany({
        where: {
            isActive: true,
            quantity: {
                lt: prisma.product.fields.minStock
            }
        }
    });
    return lowstock;
}

export async function getStockById(productId) {
    const stock = await prisma.product.findFirst({
        where: {
            id: Number(productId),
            isActive: true
        },
        select: {
            id: true,
            name: true,
            sku: true,
            quantity: true,
            minStock: true
        }
    });
    return stock;
}