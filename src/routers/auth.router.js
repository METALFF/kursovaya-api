import { Router } from "express";
import { 
    loginUserController,
    meUsersController

} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js"

const router = Router();
router.post("/login", loginUserController);
router.get("/me", authMiddleware, meUsersController)

export default router;