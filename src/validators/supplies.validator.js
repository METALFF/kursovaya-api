export function supplyValidator(req, res, next) {
    const supplyData = req.body;
    const errors = [];

    if (typeof supplyData.documentNumber !== "string" || supplyData.documentNumber.trim() === "") {
        errors.push("Поле номер документа обязательное");
    }
    if (!Number.isInteger(supplyData.supplierId) || supplyData.supplierId <= 0) {
        errors.push("SupplierId должен быть положительным целым числом");
    }
    if (supplyData.note !== undefined && typeof supplyData.note !== "string") {
        errors.push("Примечание должно быть строкой");
    }

    if (errors.length === 0) {
        return next();
    }

    return res.status(400).json({ errors });
}