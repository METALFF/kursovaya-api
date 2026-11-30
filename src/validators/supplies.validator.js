export function supplyValidator(req, res, next) {
    const supplyData = req.body;
    const errors = [];

    if (supplyData.documentNumber !== undefined && supplyData.documentNumber.trim() === "") {
        errors.push("Поле номер документа обязательное");
    }
    if (Number.isInteger(supplyData.supplierId)) {
        errors.push("Обязательное положительное число");
    }
    if (supplyData.supplierId <= 0 ) {
        errors.push("Поле не должно быть отрицательным числом");
    }
    if (note !== undefined && typeof note !== "string") {
        errors.push("Примечание должно быть строкой");
    }

    if (errors.length === 0) {
        return next();
    }
    res.status(400).json({ errors });
}