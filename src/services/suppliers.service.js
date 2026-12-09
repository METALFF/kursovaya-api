import prisma from "../config/prisma.js";

async function checkActiveSupplier(id) {
    const supplier = await prisma.supplier.findFirst({
        where: {
            id,
            isActive: true
        }
    });

    if (!supplier) {
        const error = new Error("Активный поставщик не найден");
        error.status = 404;
        throw error;
    }
    return supplier;
}

async function checkArchiveSupplier(id) {
    const supplier = await prisma.supplier.findFirst({
        where: {
            id,
            isActive: false
        }
    });
    if (!supplier) {
        const error = new Error("Архивный поставщик не найден");
        error.status = 404;
        throw error;
    }
    return supplier;
}

export async function getAllSuppliers() {
    const suppliers = await prisma.supplier.findMany({
        where: {
            isActive: true
        }
    });
    return suppliers;
};

export async function getSupplierById(id) {
    return checkActiveSupplier(id);
};

export async function postSupplier(data) {
    const existingSupplier = await prisma.supplier.findUnique({
        where: {
            email: data.email
        }
    });
    if (existingSupplier) {
        const error = new Error("Поставщик с таким email уже существует");
        error.status = 409;
        throw error;
    }

    const supplier = await prisma.supplier.create({
        data: {
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address,
            contactPerson: data.contactPerson
        }
    });
    return supplier;
};

export async function patchSupplier(id, data) {
    await checkActiveSupplier(id);
    if (data.email !== undefined) {
        const existingSupplier = await prisma.supplier.findUnique({
            where: {
                email: data.email
            }
        });

        if (existingSupplier && existingSupplier.id !== Number(id)) {
            const error = new Error("Email уже занят другим поставщиком");
            error.status = 409;
            throw error;
        }
    }

    const { name, phone, email, address, contactPerson} = data;
    const supplier = await prisma.supplier.update({
        where: { id },
        data: {
            name,
            phone,
            email,
            address,
            contactPerson
        }
    });
    return supplier;
};

export async function deleteSupplier(id) {
    await checkActiveSupplier(id);
    const supplier = await prisma.supplier.update({
        where: { id },
        data: {
            isActive: false
        }
    });
    return supplier;
};

export async function archiveSuppliers() {
    const supplier = await prisma.supplier.findMany({
        where: {
            isActive: false
        }
    });
    return supplier;
};

export async function archivedSupplierById(id) {
    return checkArchiveSupplier(id);
};

export async function restoreSupplier(id) {
    await checkArchiveSupplier(id);
    const supplier = await prisma.supplier.update({
        where: { id },
        data: {
            isActive: true
        }
    });
    return supplier;
};