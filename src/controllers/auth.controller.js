import { log } from "node:console";
import {
    registerUser,
    loginUser 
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