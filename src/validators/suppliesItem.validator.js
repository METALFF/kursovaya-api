export function supplyItemValidator(req, res, next) {
    const { productId, quantity, purchasePrice } = req.body;
    const errors = [];

    if (!Number.isInteger(productId) || productId <= 0) {
        errors.push("productId должен быть положительным целым числом");
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        errors.push("quantity должен быть положительным целым числом");
    }

    if (
        typeof purchasePrice !== "number" ||
        purchasePrice <= 0
    ) {
        errors.push("purchasePrice должен быть положительным числом");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}