import { Router } from "express";
import {
    getSupplyController,
    getSupplyByIdController,
    postSupplyController,
    postProductInSupplyController,
    confirmSupplyController,

} from "../controllers/supplies.controller.js";

const router = Router();
router.get("/", getSupplyController);
router.get("/:id", getSupplyByIdController);
router.post("/", postSupplyController);
router.post("/:id/items", postProductInSupplyController);
router.patch("/:id/post", confirmSupplyController);

export default router;