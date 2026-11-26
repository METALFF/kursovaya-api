import {
    getAllCategories,
    getCategoriesById,
    postCategory,
    patchCategory,
    deleteCategory,
    archivedCategory,
    archivedCategoryById,
    restoreCategory

 } from "../services/category.services.js";

 export async function getAllCategoriesController(req, res, next) {
    try { 
        const category = await getAllCategories();
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
 }

 export async function getCategoriesByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const category = await getCategoriesById(id);
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
 }

 export async function postCategoryController(req, res, next) {
    try {
        const category = await postCategory(req.body);
        res.status(201).json(category);
    } catch(error) {
         next(error);
    }
 }

 export async function patchCategoryController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const category = await patchCategory(id, req.body);
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
 }

 export async function deleteCategoryController(req, res, next) {
    try { 
        const id = Number(req.params.id);
        const category = await deleteCategory(id);
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
 }

 export async function archivedCategoryController(req, res, next) {
    try {
        const category = await archivedCategory();
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
 }

export async function archivedCategoryByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const category = await archivedCategoryById(id);
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
}

 export async function restoreCategoryById(req, res, next) {
    try {
        const id = Number(req.params.id);
        const category = await restoreCategory(id);
        res.status(200).json(category);
    } catch(error) {
        next(error);
    }
 }