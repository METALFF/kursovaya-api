import { Router } from "express";
import { 
    getAllSuplliersController,
    getSupplierByIdController,
    postSupplierController,
    patchSupplierController,
    deleteSupplierController,
    getArchiveSuplliersController,
    getArchivedSupplierByIdController,
    restoreSupplierController
 } from "../controllers/supplier.controller.js";
const router = Router();

router.get("/", getAllSuplliersController);
router.get("/archive", getArchiveSuplliersController);
router.get("/archive/:id", getArchivedSupplierByIdController);
router.get("/:id", getSupplierByIdController);
router.post("/", postSupplierController);
router.patch("/:id", patchSupplierController);
router.patch("/restore/:id", restoreSupplierController);
router.delete("/:id", deleteSupplierController);
export default router;