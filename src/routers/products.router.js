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
import { authMiddleware } from "../middleware/auth.middleware.js";
import { roleMiddleware } from "../middleware/role.middleware.js";
import { productValidateMiddleware } from "../validators/product.validator.js"

const router = Router();

router.get("/", getAllProductsController);
router.get("/archive", getArchiveProductsController);
router.get("/archive/:id", getArchivedProductByIdController);
router.get("/:id", getProductByIdController);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), productValidateMiddleware, postProductController);
router.patch("/:id", authMiddleware, roleMiddleware("ADMIN"), productValidateMiddleware, patchProductController);
router.patch("/restore/:id", authMiddleware, roleMiddleware("ADMIN"), restoreProductController);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), productValidateMiddleware, deleteProductController);

export default router
