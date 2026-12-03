import { Router } from "express";
import { authMiddleware }  from "../middleware/auth.middleware.js";
import { getUsersController } from "../controllers/users.controller";
const router = Router();

router.get("/", authMiddleware, getUsersController);

export default router;