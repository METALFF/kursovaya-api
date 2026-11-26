import { Router } from "express";
import { 
    getAllProductsController,
    getProductByIdController,
    patchProductController,
    postProductController,
    deleteProductController,
    getArchiveProductsController,
    getArchivedProductByIdController,
    restoreProductController
 } from "../controllers/products.controller.js";

const router = Router();

router.get("/", getAllProductsController);
router.get("/archive", getArchiveProductsController);
router.get("/archive/:id", getArchivedProductByIdController);
router.get("/:id", getProductByIdController);
router.post("/", postProductController);
router.patch("/:id", patchProductController);
router.patch("/restore/:id", restoreProductController);
router.delete("/:id", deleteProductController);

export default router
