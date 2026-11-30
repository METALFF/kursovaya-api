export function productValidateMiddleware(req, res, next) {
    const productData = req.body;
    const errors = [];


    if (typeof productData.name !== "string" || productData.name.trim() === "") {
        errors.push("Название обязательно и должно быть строкой")
    }
    if (typeof productData.price !== "number" || productData.price <= 0) {
        errors.push("Цена должна быть больше 0 и обязательно числом");
    }
    if (!Number.isInteger(productData.quantity)) {
        errors.push("Количество должно быть целым числом");
    }
    if (productData.quantity < 0) {
        errors.push("Количество не должно быть отрицательным числом");
    }
    if (!Number.isInteger(productData.minStock)) {
        errors.push("Минимальное количество должно быть целым числом");
    }
    if (productData.minStock < 0) {
        errors.push("Минимальное количество не должно быть отрицательным числом")
    }
    if (!Number.isInteger(productData.categoryId) || productData.categoryId <= 0) {
        errors.push("Id категории должно быть положительным числом");
    }
    
    if (errors.length === 0) {
        return next();
    }

    return res.status(400).json({ errors });
}