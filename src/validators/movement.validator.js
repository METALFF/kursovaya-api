export function validateMovementId(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Некорректный ID движения"
        });
    }

    next();
}

export function validateMovementProductId(req, res, next) {
    const productId = Number(req.params.productId);

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({
            message: "Некорректный ID товара"
        });
    }

    next();
}
