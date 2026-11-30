import prisma from "../config/prisma.js";

async function checkCategory(categoryId) {
    const category = await prisma.category.findUnique({
        where: { id: categoryId }
    });

    if (!category) {
        throw new Error("Категория не найдена");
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
        throw new Error("Активный товар не найден");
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
    return prisma.product.findFirst({
        where: { 
            id,
            isActive: true
         }
    });
};

export async function postProduct(data) {
    await checkCategory(data.categoryId);

    return await prisma.product.create({
        data: {
            name: data.name,
            sku: data.sku,
            description: data.description,
            price: data.price,
            categoryId: data.categoryId
        }
    });
};

export async function patchProduct(id, data) {
    await checkActiveProduct(id);
    if (data.categoryId !== undefined) {
        await checkCategory(data.categoryId);
    }


    const { name, sku, price, description, categoryId} = data;
    return await prisma.product.update({
        where: { id },
        data: {
            name,
            sku,
            price,
            description,
            categoryId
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
    return prisma.product.findFirst({
        where: {
            id: id,
            isActive: false
        }
    });
};

export async function restoreProduct(id) {
    const product = await prisma.product.findFirst({
        where: { 
            id,
            isActive: false
         }
    });
    if (!product) {
        throw new Error("Архивный товар не найден");
    }

    return prisma.product.update({
        where: { id },
        data: {
            isActive: true
        }
    });
};