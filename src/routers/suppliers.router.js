import { Router } from "express";
import { 
    getAllSuppliersController,
    getSupplierByIdController,
    postSupplierController,
    patchSupplierController,
    deleteSupplierController,
    getArchiveSuppliersController,
    getArchivedSupplierByIdController,
    restoreSupplierController
 } from "../controllers/supplier.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { roleMiddleware } from "../middleware/role.middleware.js";
import { 
    validateCreateSupplier,
    validateUpdateSupplier

 } from "../validators/suppliers.validator.js";

const router = Router();

router.get("/", getAllSuppliersController);
router.get("/archive", getArchiveSuppliersController);
router.get("/archive/:id", getArchivedSupplierByIdController);
router.get("/:id", getSupplierByIdController);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), validateCreateSupplier, postSupplierController);
router.patch("/:id", authMiddleware, roleMiddleware("ADMIN"), validateUpdateSupplier, patchSupplierController);
router.patch("/restore/:id", authMiddleware, roleMiddleware("ADMIN"), restoreSupplierController);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), deleteSupplierController);
export default router;