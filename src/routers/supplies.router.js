import { Router } from "express";
import {
    getSupplyController,
    getSupplyByIdController,
    postSupplyController,
    postProductInSupplyController,
    confirmSupplyController,
    cancelSupplyController

} from "../controllers/supplies.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { roleMiddleware } from "../middleware/role.middleware.js";
import { supplyValidator } from "../validators/supplies.validator.js";
import { supplyItemValidator } from "../validators/suppliesItem.validator.js";

const router = Router();
router.get("/", getSupplyController);
router.get("/:id", getSupplyByIdController);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), supplyValidator, postSupplyController);
router.post("/:id/items", authMiddleware, roleMiddleware("ADMIN"), supplyItemValidator, postProductInSupplyController);
router.patch("/:id/post", authMiddleware, roleMiddleware("ADMIN"), confirmSupplyController);
router.patch("/:id/cancel", authMiddleware, roleMiddleware("ADMIN"), cancelSupplyController);

export default router;