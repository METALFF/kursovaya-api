import prisma from "../config/prisma.js";

export async function getAllSuplliers() {
    const suppliers = await prisma.supplier.findMany({
        where: {
            isActive: true
        }
    });
    return suppliers;
};

export async function getSupplierById(id) {
    const supplier = prisma.supplier.findUnique({
        where: { id }
    });
    return supplier;
};

export async function postSupplier(data) {
    const supplier = prisma.supplier.create({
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
    const supplier = prisma.supplier.update({
        where: { id },
        data: {
            isActive: false
        }
    });
    return supplier;
};

export async function archiveSuplliers() {
    const supplier = await prisma.supplier.findMany({
        where: {
            isActive: false
        }
    });
    return supplier;
};

export async function archivedSupplierById(id) {
    const supplier = await prisma.supplier.findFirst({
        where: {
            id: id,
            isActive: false
        }
    });
    return supplier;
};

export async function restoreSupplier(id) {
    const supplier = await prisma.supplier.update({
        where: { id },
        data: {
            isActive: true
        }
    });
    return supplier;
};