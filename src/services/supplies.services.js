import prisma from "../config/prisma.js";

export async function getSupply() {
    const supply = await prisma.supply.findMany({
        include: {
            supplier: true
        }
    });
    return supply;
};

export async function getSupplyById(id) {
    const supply = await prisma.supply.findUnique({
        where: { id: Number(id) },
        include: {
            supplyItem: true
        }
    });
    return supply;
};

export async function postSupply(data) {
    const supply = await prisma.supply.create({
        data: {
            documentNumber: data.documentNumber,
            note: data.note,
            supplier: {
                connect: {
                    id: data.supplierId
                }
            },
            user: {
                connect: {
                    id: data.userId
                }
            }
        }
    });
    return supply;
};

export async function postProductsInSupply(data, supplyId) {
    const supply = await prisma.supply.findUnique({
        where: { id: Number(supplyId) }
    });

    if (!supply) {
        throw new Error("Поставка не найдена");
    }
    if (supply.status !== "DRAFT") {
        throw new Error("Нельзя изменить проведенную или отмененную поставку");
    }

    const supplyItem = await prisma.supplyItem.create({
        data: {
            quantity: data.quantity,
            supply: {
                connect: { id: supplyId}
            },
            product: {
                connect: { id: data.productId}
            },
            purchasePrice: data.purchasePrice
       }
    });
    return supplyItem;
};

export async function confirmSupply(id) {
    return await prisma.$transaction(async (tx)=> {
        const supply = await tx.supply.findUnique({
            where: {id: Number(id)},
            include: {
                supplyItem: true
            }
        });

        if (!supply) {
            throw new Error("Поставка не найдена");
        }
        if (supply.status !== "DRAFT") {
            throw new Error("Поставка уже проведена или отменена");
        }

        for (const item of supply.supplyItem) {
            await tx.product.update({
                where: {id: item.productId},
                data: {
                    quantity: {
                        increment: item.quantity
                    }
                }
            });

            await tx.stockMovement.create({
                data: {
                    product: {
                        connect: { id: item.productId }
                    },
                    user: {
                        connect: { id: supply.userId}
                    },
                    supplyItem: {
                        connect: { id: item.id }
                    },
                    movementType: "INCOME",
                    direction: "INCREASE",
                    quantity: item.quantity,
                    note: `Поступление по поставке ${supply.id}`
                }
            });
        }
        const updatedSupply = await tx.supply.update({
            where: { id: supply.id},
            data: {
                status: "POSTED"
            },
            include: {
                supplyItem: true
            }
        });
        return updatedSupply;
    })
}