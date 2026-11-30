import { Router } from "express";
import {
    getMovementsController,
    getMovementsByIdController,
    getMovementsByProductIdController
} from "../controllers/movement.controller.js";


const router = Router();

router.get("/", getMovementsController);
router.get("/product/:productId", getMovementsByProductIdController);
router.get("/:id", getMovementsByIdController);

export default router;