import { 
    getUsers,
    createUser,
    updateUser,
    archiveUser,
    restoreUser,
    getArchivedUsers

 } from "../services/user.services.js";

export async function getUsersController(req, res, next) {
    try {
        const users = await getUsers();
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
}

export async function createUserController(req, res, next) {
    try {
        const user = await createUser(req.body, req.user);
        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
}

export async function updateUserController(req, res, next) {
    try {
        const user = await updateUser(req.params.id, req.body, req.user);
        res.status(200).json(user);
    } catch(error) {
        next(error);
    }
}

export async function getArchivedUsersController(req, res, next) {
    try {
        const user = await getArchivedUsers();
        res.status(200).json(user)
    } catch (error) {
        next(error);
    }
}

export async function archiveUserController(req, res, next) {
    try {
        const user = await archiveUser(req.params.id, req.user);
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
}

export async function restoreUserController(req, res, next) {
    try {
        const user = await restoreUser(req.params.id, req.user);
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
}