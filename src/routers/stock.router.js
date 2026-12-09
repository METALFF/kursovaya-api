import { Router } from "express";
import {
    getStockController,
    getLowStockController,
    getStockByIdController

} from "../controllers/stock.controller.js";
import { 
    validateStockId
} from "../validators/stock.validator.js"

const router = Router();

router.get("/", getStockController);
router.get("/lowstock", getLowStockController);
router.get("/:productId", validateStockId, getStockByIdController);

export default router;