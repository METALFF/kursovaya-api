import prisma from "../config/prisma.js";

async function checkActiveCategory(id) {
    const category = await prisma.category.findFirst({
        where: {
            id,
            isActive: true
        }
    });

    if (!category) {
        const error = new Error("Активная категория не найдена");
        error.status = 404;
        throw error;
    }
    return category;
}

export async function getAllCategories() {
    const category = await prisma.category.findMany({
        where: {
            isActive: true
        }
    });
    return category;
};

export async function getCategoriesById(id) {
    const category = await prisma.category.findUnique({
        where: { id }
    });
    if (!category) {
        const error = new Error("Категория не найдена");
        error.status = 404;
        throw error;
    }

    return category;
};

export async function postCategory(data) {
    const category = await prisma.category.create({
        data: {
            name: data.name,
            description: data.description
        }
    });
    return category;
};

export async function patchCategory(id, data) {
    const { name, description } = data
    await checkActiveCategory(id);
    const category = await prisma.category.update({
        where: { id },
        data: {
            name,
            description 
        }
    });
    return category;
};

export async function deleteCategory(id) {
    await checkActiveCategory(id);
    const category = await prisma.category.update({
        where: { id },
        data: {
            isActive: false
        }
    });
    return category;
};

export async function archivedCategory() {
    const category = await prisma.category.findMany({   
        where: {
            isActive: false
        }
    });
    return category;
};

export async function archivedCategoryById(id) {
    const category = await prisma.category.findFirst({
        where: { 
            id: id,
            isActive: false
         }
    });
    if (!category) {
        const error = new Error("Архивная категория не найдена");
        error.status = 404;
        throw error;
    }

    return category;
};

export async function restoreCategory(id) {
    const category = await prisma.category.findFirst({
        where: { 
            id,
            isActive: false
        }
    });
    if (!category) {
        const error = new Error("Архивная категория не найдена");
        error.status = 404;
        throw error;
    }

    return await prisma.category.update({
        where: { id },
        data: {
            isActive: true
        }
    });
};