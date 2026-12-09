import prisma from "../config/prisma.js";

async function checkCategory(categoryId) {
    const category = await prisma.category.findFirst({
        where: { 
            id: categoryId,
            isActive: true
         }
    });

    if (!category) {
        const error = new Error("Категория не найдена");
        error.status = 404;
        throw error;
    }
}

async function checkActiveProduct(id) {
    const product = await prisma.product.findFirst({
        where: {
            id,
            isActive: true
        }
    });

    if (!product) {
        const error = new Error("Активный товар не найден");
        error.status = 404;
        throw error;
    }
    return product;
}



export async function getAllProducts() {
    const products = await prisma.product.findMany({
        where: {
            isActive: true
        }
    });
    return products;
};

export async function getProductById(id) {
    const product = await prisma.product.findFirst({
        where: { 
            id,
            isActive: true
         }
    });
    if (!product) {
        const error = new Error("Продукт не найден");
        error.status = 404;
        throw error;
    }

    return product;

};

export async function postProduct(data) {
    await checkCategory(data.categoryId);

    return await prisma.product.create({
        data: {
            name: data.name,
            sku: data.sku,
            description: data.description,
            price: data.price,
            categoryId: data.categoryId,
            quantity: data.quantity,
            minStock: data.minStock
        }
    });
};

export async function patchProduct(id, data) {
    await checkActiveProduct(id);
    if (data.categoryId !== undefined) {
        await checkCategory(data.categoryId);
    }

    const { name, sku, price, description, categoryId, quantity, minStock } = data;
    return await prisma.product.update({
        where: { id },
        data: {
            name,
            sku,
            price,
            description,
            categoryId,
            quantity,
            minStock
        }
    });
};

export async function deleteProduct(id) {
    await checkActiveProduct(id);
   return prisma.product.update({
        where: { id },
        data: {
            isActive: false
        }
    });
};

export async function archiveProducts() {
    return prisma.product.findMany({
        where: {
            isActive: false
        }
    });
};

export async function archivedProductsById(id) {
    const archiveProduct = await prisma.product.findFirst({
        where: {
            id: id,
            isActive: false
        }
    });
    if (!archiveProduct) {
        const error = new Error("Архивный товар отсутсвует");
        error.status = 404;
        throw error;
    }

    return archiveProduct;
};

export async function restoreProduct(id) {
    const product = await prisma.product.findFirst({
        where: { 
            id,
            isActive: false
         }
    });
    if (!product) {
        const error = new Error("Архивный товар не найден");
        error.status = 404;
        throw error;
    }

    return prisma.product.update({
        where: { id },
        data: {
            isActive: true
        }
    });
};