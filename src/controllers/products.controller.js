import { 
    getAllProducts, 
    getProductById, 
    postProduct,
    patchProduct,
    deleteProduct,
    archiveProducts,
    archivedProductsById,
    restoreProduct
} from "../services/products.service.js";


export async function getAllProductsController(req, res, next) {
    try {
        const products = await getAllProducts();
        res.status(200).json(products);
    } catch(error) {
       next(error);
    }
}

export async function getProductByIdController(req, res, next) {
    try {
        const id  = Number(req.params.id);
        const product = await getProductById(id);
        res.status(200).json(product);
    } catch(error) {
        next(error);
    }
}

export async function postProductController(req, res, next) {
    try {
        const product = await postProduct(req.body);
        res.status(201).json(product);
    } catch(error) {
        next(error);
    }
}

export async function patchProductController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const product = await patchProduct(id, req.body);
        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
}

export async function deleteProductController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const product = await deleteProduct(id);
        res.status(200).json(product);
    } catch(error) {
        next(error);
    }
}

export async function getArchiveProductsController(req, res, next) {
    try {
        const product = await archiveProducts();
        res.status(200).json(product);
    } catch(error) {
        next(error);
    }
}

export async function getArchivedProductByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const product = await archivedProductsById(id);
        res.status(200).json(product);
    } catch(error) {
        next(error);
    }
}

export async function restoreProductController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const product = await restoreProduct(id, req.body);
        res.status(200).json(product);
    } catch(error) {
        next(error);
    }
}