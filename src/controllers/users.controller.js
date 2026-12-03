import { getUsers } from "../services/user.services.js";

export async function getUsersController(req, res, next) {
    try {
        const users = await getUsers();
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
}