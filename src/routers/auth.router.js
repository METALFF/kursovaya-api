import { Router } from "express";
import { 
    loginUserController,
    meUsersController,
    registerUserController

} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js"
import { validateRegister } from "../validators/users.validator.js";

const router = Router();
router.post("/login", loginUserController);
router.get("/me", authMiddleware, meUsersController);
router.post("/register", validateRegister, registerUserController);

export default router;