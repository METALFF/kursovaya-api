import { Router } from "express";
import { authMiddleware }  from "../middleware/auth.middleware.js";
import { roleMiddleware } from "../middleware/role.middleware.js";
import { 
    validateUsers,
    validateUpdateUser
 } from "../validators/users.validator.js";
import { 
    getUsersController,
    createUserController,
    updateUserController,
    getArchivedUsersController,
    archiveUserController,
    restoreUserController

 } from "../controllers/users.controller.js";
const router = Router();

router.get("/", authMiddleware, getUsersController);
router.get("/archive", authMiddleware, getArchivedUsersController);
router.patch("/:id/archive", authMiddleware, roleMiddleware("ADMIN"), archiveUserController);
router.patch("/restore/:id", authMiddleware, roleMiddleware("ADMIN"), restoreUserController);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), validateUsers, createUserController);
router.patch("/:id", authMiddleware, roleMiddleware("ADMIN"), validateUpdateUser, updateUserController);

export default router;