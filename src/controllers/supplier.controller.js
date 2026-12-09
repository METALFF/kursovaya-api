import { 
    getAllSuppliers,
    getSupplierById,
    postSupplier,
    patchSupplier,
    deleteSupplier,
    archiveSuppliers,
    archivedSupplierById,
    restoreSupplier
} from "../services/suppliers.service.js";

export async function getAllSuppliersController(req, res, next) {
    try {
        const supplier = await getAllSuppliers();
        res.status(200).json(supplier);
    } catch(error) {
        next(error);
    }
}

export async function getSupplierByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const supplier = await getSupplierById(id);
        res.status(200).json(supplier);
     } catch(error) {
        next(error);
     }
}

export async function postSupplierController(req, res, next) {
    try {
        const supplier = await postSupplier(req.body);
        res.status(201).json(supplier);
    } catch(error) {
        next(error);
    }
}

export async function patchSupplierController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const supplier = await patchSupplier(id, req.body);
        res.status(200).json(supplier);
    } catch(error) {
        next(error);
    }
}

export async function deleteSupplierController(req, res, next) {
    try{ 
        const id = Number(req.params.id);
        const supplier = await deleteSupplier(id);
        res.status(200).json(supplier);
    } catch(error) {
        next(error);
    }
}

export async function getArchiveSuppliersController(req, res, next) {
    try {
        const supplier = await archiveSuppliers();
        res.status(200).json(supplier);
    } catch(error) {
        next(error);
    }
}

export async function getArchivedSupplierByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const supplier = await archivedSupplierById(id)
        res.status(200).json(supplier);
    } catch(error) {
        next(error);
    }
}

export async function restoreSupplierController(req, res, next) {
    try{ 
        const id = Number(req.params.id);
        const supplier = await restoreSupplier(id, req.body);
        res.status(200).json(supplier);
    } catch(error) {
        next(error);
    }
}