import prisma from "../config/prisma.js";

export async function getStock() {
    const stock = await prisma.product.findMany({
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
            quantity: {
                lt: prisma.product.fields.minStock
            }
        }
    });
    return lowstock;
}

export async function getStockById(productId) {
    const stock = await prisma.product.findUnique({
        where: {
            id: Number(productId)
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