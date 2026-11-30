import prisma from "../config/prisma.js";

export async function getSupply() {
    return await prisma.supply.findMany({
        include: {
            supplier: true
        }
    });
}

export async function getSupplyById(id) {
    const supply = await prisma.supply.findUnique({
        where: { id: Number(id) },
        include: {
            supplyItem: true
        }
    });

    if (!supply) {
        throw new Error("Поставка не найдена");
    }

    return supply;
}

export async function postSupply(data, userId) {
    const supplier = await prisma.supplier.findFirst({
        where: {
            id: Number(data.supplierId),
            isActive: true
        }
    });

    if (!supplier) {
        throw new Error("Активный поставщик не найден");
    }
    const existingSupply = await prisma.supply.findUnique({
        where: {
            documentNumber: data.documentNumber
        }
    });
    if (existingSupply) {
        throw new Error("Поставка с таким номером документа уже существует");
    }

    return await prisma.supply.create({
        data: {
            documentNumber: data.documentNumber,
            note: data.note,
            supplier: {
                connect: {
                    id: supplier.id
                }
            },
            user: {
                connect: {
                    id: Number(userId)
                }
            }
        }
    });
}

export async function postProductsInSupply(data, supplyId) {
    const supplyIdNumber = Number(supplyId);
    const productIdNumber = Number(data.productId);

    const supply = await prisma.supply.findUnique({
        where: {
            id: supplyIdNumber
        }
    });

    if (!supply) {
        throw new Error("Поставка не найдена");
    }
    if (supply.status !== "DRAFT") {
        throw new Error("Нельзя изменить проведенную или отмененную поставку");
    }

    const product = await prisma.product.findFirst({
        where: {
            id: productIdNumber,
            isActive: true
        }
    });

    if (!product) {
        throw new Error("Активный товар не найден");
    }

    return await prisma.supplyItem.create({
        data: {
            quantity: data.quantity,
            purchasePrice: data.purchasePrice,
            supply: {
                connect: {
                    id: supplyIdNumber
                }
            },
            product: {
                connect: {
                    id: productIdNumber
                }
            }
        }
    });
}

export async function confirmSupply(id) {
    return await prisma.$transaction(async (tx) => {
        const supply = await tx.supply.findUnique({
            where: {
                id: Number(id)
            },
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
        if (supply.supplyItem.length === 0) {
            throw new Error("Нельзя провести пустую поставку");
        }

        for (const item of supply.supplyItem) {
            await tx.product.update({
                where: {
                    id: item.productId
                },
                data: {
                    quantity: {
                        increment: item.quantity
                    }
                }
            });

            await tx.stockMovement.create({
                data: {
                    product: {
                        connect: {
                            id: item.productId
                        }
                    },
                    user: {
                        connect: {
                            id: supply.userId
                        }
                    },
                    supplyItem: {
                        connect: {
                            id: item.id
                        }
                    },
                    movementType: "INCOME",
                    direction: "INCREASE",
                    quantity: item.quantity,
                    note: `Поступление по поставке ${supply.id}`
                }
            });
        }

        return await tx.supply.update({
            where: {
                id: supply.id
            },
            data: {
                status: "POSTED"
            },
            include: {
                supplyItem: true
            }
        });
    });
}

export async function cancelSupply(id) {
    const supply = await prisma.supply.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!supply) {
        throw new Error("Поставка не найдена");
    }
    if (supply.status !== "DRAFT") {
        throw new Error("Можно отменить только черновик");
    }

    return await prisma.supply.update({
        where: {
            id: supply.id
        },
        data: {
            status: "CANCELLED"
        }
    });
}
