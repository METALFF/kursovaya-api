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
const router = Router();

router.get("/", getAllCategoriesController);
router.get("/archived", archivedCategoryController);
router.get("/archived/:id", archivedCategoryByIdController);
router.get("/:id", getCategoriesByIdController);
router.post("/", postCategoryController);
router.patch("/:id", patchCategoryController);
router.patch("/restore/:id", restoreCategoryById);
router.delete("/:id", deleteCategoryController);

export default router