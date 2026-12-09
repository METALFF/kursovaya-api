export function validateCreateCategory(req, res, next) {
    const categoryData = req.body;
    const errors = [];

    if (typeof categoryData.name !== "string" || categoryData.name.trim() === "") {
        errors.push("Название — обязательное поле");
    }

    if (
        categoryData.description !== undefined &&
        typeof categoryData.description !== "string"
    ) {
        errors.push("Описание должно быть строкой");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}

export function validateUpdateCategory(req, res, next) {
    const categoryData = req.body;
    const errors = [];

    if (
        categoryData.name !== undefined &&
        (typeof categoryData.name !== "string" || categoryData.name.trim() === "")
    ) {
        errors.push("Название должно быть непустой строкой");
    }

    if (
        categoryData.description !== undefined &&
        typeof categoryData.description !== "string"
    ) {
        errors.push("Описание должно быть строкой");
    }

    if (Object.keys(categoryData).length === 0) {
        errors.push("Необходимо передать хотя бы одно поле для обновления");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}
