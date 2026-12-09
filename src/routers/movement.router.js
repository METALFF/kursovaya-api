import { Router } from "express";
import {
    getMovementsController,
    getMovementsByIdController,
    getMovementsByProductIdController
} from "../controllers/movement.controller.js";
import {
    validateMovementId,
    validateMovementProductId
} from "../validators/movement.validator.js";


const router = Router();

router.get("/", getMovementsController);
router.get("/product/:productId", validateMovementProductId, getMovementsByProductIdController);
router.get("/:id", validateMovementId, getMovementsByIdController);

export default router;