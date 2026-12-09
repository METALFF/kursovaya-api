import { Router } from "express";
import  { 
    getAllCategoriesController, 
    getCategoriesByIdController,
    postCategoryController,
    patchCategoryController,
    deleteCategoryController,
    archivedCategoryController,
    archivedCategoryByIdController,
    restoreCategoryById

} from "../controllers/category.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { roleMiddleware } from "../middleware/role.middleware.js";
import { 
    validateCreateCategory,
    validateUpdateCategory

 } from "../validators/category.validator.js";

const router = Router();

router.get("/", getAllCategoriesController);
router.get("/archived", archivedCategoryController);
router.get("/archived/:id", archivedCategoryByIdController);
router.get("/:id", getCategoriesByIdController);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), validateCreateCategory, postCategoryController);
router.patch("/:id", authMiddleware, roleMiddleware("ADMIN"), validateUpdateCategory, patchCategoryController);
router.patch("/restore/:id", authMiddleware, roleMiddleware("ADMIN"), restoreCategoryById);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), deleteCategoryController);

export default router