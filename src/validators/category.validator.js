export function categoryValidator(req, res, next) {
    const categoryData = req.body;
    const errors = [];

    if (typeof categoryData.name !== "string" && categoryData.name.trim() === "") {
        errors.push("Название обязательное поле");
    }
    if (categoryData.description !== undefined && typeof categoryData.description !== "string") {
        errors.push("Описание должно быть строкой");
    }

    if(errors.length === 0) {
        return next()
    }
    return res.status(400).json({ errors });
}