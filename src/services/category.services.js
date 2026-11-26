import prisma from "../config/prisma.js";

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
    const category = await prisma.category.findUnique({
        where: { 
            id: id,
            isActive: false
         }
    });
    return category;
};

export async function restoreCategory(id) {
    const category = await prisma.category.update({
        where: { id },
        data: {
            isActive: true
        }
    });
    return category;
};