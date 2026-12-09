export function validateStockId(req, res, next) {
    const productId = Number(req.params.productId);

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({
            message: "Некорректный ID товара"
        });
    }

    next();
}
