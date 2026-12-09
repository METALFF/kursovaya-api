
export function supplyValidator(req, res, next) {
    const supplyData = req.body;
    const errors = [];

    if (
        typeof supplyData.documentNumber !== "string" ||
        supplyData.documentNumber.trim() === ""
    ) {
        errors.push("Номер документа обязателен");
    }

    if (
        !Number.isInteger(supplyData.supplierId) ||
        supplyData.supplierId <= 0
    ) {
        errors.push("ID поставщика должен быть положительным целым числом");
    }

    if (
        supplyData.note !== undefined &&
        (typeof supplyData.note !== "string" || supplyData.note.trim() === "")
    ) {
        errors.push("Примечание должно быть непустой строкой");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}
