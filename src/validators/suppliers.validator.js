export function suppliersValidator(req, res, next) {
    const supplierData = req.body;
    const errors = []

    if (req.method === "POST") {
        if (typeof supplierData.name !== "string" || supplierData.name.trim() === "") {
            errors.push("Название поставщика обязательно");
        }
    } else if (req.method === "PATCH") {
        if (supplierData.name !== undefined) {
            if (typeof supplierData.name !== "string" || supplierData.name.trim() === "") {
                errors.push("Название должно быть непустой строкой");
            }
        }
    }

    if (req.method === "POST") {
        if (typeof supplierData.phone !== "string" || supplierData.phone.trim() === "") {
            errors.push("Телефон должен быть обязательной и не пустой строкой");
        }
    } else if (req.method === "PATCH") {
        if (supplierData.phone !== undefined) {
            if (typeof supplierData.phone !== "string" || supplierData.phone.trim() === "") {
                errors.push("Телефон должен быть не пустой строкой");
            }
        }
    }

    if (req.method === "POST") {
        if (typeof supplierData.email !== "string" || supplierData.email.trim() === "") {
            errors.push("Email обязателен и должен быть строкой");
        }
    } else if (req.method === "PATCH") {
        if (supplierData.email !== undefined) {
            if (typeof supplierData.email !== "string" || supplierData.email.trim() == "") {
                errors.push("Email должен быть не пустой строкой")
            }
        }
    }

    if (req.method === "POST") {
        if (typeof supplierData.address !== "string" || supplierData.address.trim() === "") {
            errors.push("Адрес обязателен и не должен быть пустой строкой");
        }
    } else if (req.method === "PATCH") {
        if (supplierData.address !== undefined) {
            if (typeof supplierData.address !== "string" || supplierData.address.trim() === "") {
                errors.push("Адрес должен быть не пустой строкой");
            }
        }
    }

    if (req.method === "POST") {
        if (typeof supplierData.contactPerson !== "string" || supplierData.contactPerson.trim() === "") {
            errors.push("Контактное лицо обзятелен и не должен быть пустой строкой");
        }
    }  else if (req.method === "PATCH") {
            if (supplierData.contactPerson !== undefined) {
                if (typeof supplierData.contactPerson !== "string" || supplierData.contactPerson.trim() === "") {
                    errors.push("Контактное лицо должно быть не пустой строкой");
                }
            }
        }

    if (errors.length === 0) {
        return next();
    }
    return res.status(400).json({ errors });
}