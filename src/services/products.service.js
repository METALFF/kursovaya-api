import prisma from "../config/prisma.js";

export async function getAllProducts() {
    const products = await prisma.product.findMany({
        where: {
            isActive: true
        }
    });
    return products;
};

export async function getProductById(id) {
    const product = await prisma.product.findUnique({
        where: { id }
    })
    return product;
};

export async function postProduct(data) {
    const product = await prisma.product.create({
        data: {
            name: data.name,
            sku: data.sku,
            description: data.description,
            price: data.price,
            categoryId: data.categoryId
        }
    });
    return product;
};

export async function patchProduct(id, data) {
    const { name, sku, price, description, categoryId} = data;
    const product = await prisma.product.update({
        where: { id },
        data: {
            name,
            sku,
            price,
            description,
            categoryId
        }
    });
    return product;
};

export async function deleteProduct(id) {
    const product = await prisma.product.update({
        where: { id },
        data: {
            isActive: false
        }
    });
    return product;
};

export async function archiveProducts() {
    const product = await prisma.product.findMany({
        where: {
            isActive: false
        }
    });
    return product;
};

export async function archivedProductsById(id) {
    const product = await prisma.product.findFirst({
        where: {
            id: id,
            isActive: false
        }
    });
    return product;
};

export async function restoreProduct(id) {
    const product = await prisma.product.update({
        where: { id },
        data: {
            isActive: true
        }
    });
    return product;
};