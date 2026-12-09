
export function validateCreateSupplier(req, res, next) {
    const data = req.body;
    const errors = [];

    const requiredFields = ["name", "phone", "email", "address", "contactPerson"];

    for (const field of requiredFields) {
        if (typeof data[field] !== "string" || data[field].trim() === "") {
            errors.push(`${field} — обязательное поле`);
        }
    }

    if (typeof data.email === "string" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push("Некорректный формат email");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}

export function validateUpdateSupplier(req, res, next) {
    const data = req.body;
    const errors = [];

    const fields = ["name", "phone", "email", "address", "contactPerson"];

    if (Object.keys(data).length === 0) {
        errors.push("Передайте хотя бы одно поле для обновления");
    }

    for (const field of fields) {
        if (data[field] !== undefined &&
            (typeof data[field] !== "string" || data[field].trim() === "")) {
            errors.push(`${field} должно быть непустой строкой`);
        }
    }

    if (data.email !== undefined &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push("Некорректный формат email");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}