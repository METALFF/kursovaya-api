import { Router } from "express";
import {
    getStockController,
    getLowStockController,
    getStockByIdController

} from "../controllers/stock.controller.js";

const router = Router();

router.get("/", getStockController);
router.get("/lowstock", getLowStockController);
router.get("/:productId", getStockByIdController);

export default router;