export function validateUsers(req, res, next) {
    const { name, email, password, role } = req.body;

    const errors = [];

    if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 50) {
        errors.push("Имя должно содержать от 2 до 50 символов");
    }

    if (
        !email ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        errors.push("Некорректный email");
    }

    if (
        !password ||
        typeof password !== "string" ||
        password.length < 8
    ) {
        errors.push("Пароль должен содержать минимум 8 символов");
    }

    if (!["USER", "ADMIN"].includes(role)) {
        errors.push("Недопустимая роль пользователя");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}


export function validateUpdateUser(req, res, next) {
    const { name, email, password, role } = req.body;

    const errors = [];

    if (name !== undefined) {
        if (
            typeof name !== "string" ||
            name.trim().length < 2 ||
            name.trim().length > 50
        ) {
            errors.push("Имя должно содержать от 2 до 50 символов");
        }
    }

    if (email !== undefined) {
        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            errors.push("Некорректный email");
        }
    }

    if (password !== undefined && password !== "") {
        if (
            typeof password !== "string" ||
            password.length < 8
        ) {
            errors.push("Пароль должен содержать минимум 8 символов");
        }
    }

    if (
        role !== undefined &&
        !["USER", "ADMIN"].includes(role)
    ) {
        errors.push("Недопустимая роль пользователя");
    }

    if (Object.keys(req.body).length === 0) {
        errors.push("Нет данных для обновления");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}

export function validateRegister(req, res, next) {
    const { name, email, password, role } = req.body;
    const errors = [];

    if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        name.trim().length > 50
    ) {
        errors.push("Имя должно содержать от 2 до 50 символов");
    }

    if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        errors.push("Некорректный email");
    }

    if (
        typeof password !== "string" ||
        password.length < 8
    ) {
        errors.push("Пароль должен содержать минимум 8 символов");
    }

    if (role !== undefined) {
        errors.push("Роль назначается автоматически");
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}