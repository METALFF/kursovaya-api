import {
    loginUser,
    meUsers,
    registerUser
} from "../services/auth.services.js";

export async function loginUserController(req, res, next) {
    try {
        const { email, password } = req.body;
        const login = await loginUser({
            email,
            password
        });
        res.status(200).json(login);
    } catch(error) {
        next(error);
    }
}

export async function registerUserController(req, res, next) {
    try {
        const register = await registerUser(req.body);
        res.status(201).json(register);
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