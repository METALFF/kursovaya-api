import {
    registerUser,
    loginUser,
    meUsers
} from "../services/auth.services.js";

export async function registerUserController(req, res, next) {
    try {
        const { name, email, password} = req.body
        const register = await registerUser({
            name,
            email,
            password
        });
        res.status(201).json(register);
    } catch(error) {
        next(error);
    }
}

export async function loginUserController(req, res, next) {
    try {
        const { email, password } = req.body;
        const login = await loginUser({
            email,
            password
        });
        res.status(201).json(login);
    } catch(error) {
        next(error);
    }
}

export async function meUsersController(req, res, next) {
    try {
        const id = Number(req.user.id);
        const user = await meUsers(id);
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
}