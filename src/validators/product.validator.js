
export function validateCreateProduct(req, res, next) {
    const productData = req.body;
    const errors = [];

    if (typeof productData.name !== "string" || productData.name.trim() === "") {
        errors.push("Название обязательно и должно быть строкой");
    }

    if (typeof productData.price !== "number" || productData.price <= 0) {
        errors.push("Цена должна быть больше 0");
    }

    if (!Number.isInteger(productData.quantity) || productData.quantity < 0) {
        errors.push("Количество должно быть целым неотрицательным числом");
    }

    if (!Number.isInteger(productData.minStock) || productData.minStock < 0) {
        errors.push("Минимальное количество должно быть целым неотрицательным числом");
    }

    if (!Number.isInteger(productData.categoryId) || productData.categoryId <= 0) {
        errors.push("ID категории должно быть положительным целым числом");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}

export function validateUpdateProduct(req, res, next) {
    const productData = req.body;
    const errors = [];

    if (Object.keys(productData).length === 0) {
        errors.push("Передайте хотя бы одно поле для обновления");
    }

    if (productData.name !== undefined &&
        (typeof productData.name !== "string" || productData.name.trim() === "")) {
        errors.push("Название должно быть непустой строкой");
    }

    if (productData.price !== undefined &&
        (typeof productData.price !== "number" || productData.price <= 0)) {
        errors.push("Цена должна быть больше 0");
    }

    if (productData.quantity !== undefined &&
        (!Number.isInteger(productData.quantity) || productData.quantity < 0)) {
        errors.push("Количество должно быть целым неотрицательным числом");
    }

    if (productData.minStock !== undefined &&
        (!Number.isInteger(productData.minStock) || productData.minStock < 0)) {
        errors.push("Минимальное количество должно быть целым неотрицательным числом");
    }

    if (productData.categoryId !== undefined &&
        (!Number.isInteger(productData.categoryId) || productData.categoryId <= 0)) {
        errors.push("ID категории должно быть положительным целым числом");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}
