import {
    getSupply,
    getSupplyById,
    postSupply,
    postProductsInSupply,
    confirmSupply,
    cancelSupply

} from "../services/supplies.services.js";

export async function getSupplyController(req, res, next) {
    try {
        const supply = await getSupply();
        res.status(200).json(supply);
    } catch(error) {
        next(error);
    }
}

export async function getSupplyByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const supply = await getSupplyById(id);
        res.status(200).json(supply);
    } catch(error) {
        next(error);
    }
}

export async function postSupplyController(req, res, next) {
    try{ 
        const supply = await postSupply(req.body, req.user.id);
        res.status(201).json(supply);
    } catch(error) {
        next(error);
    }
}

export async function postProductInSupplyController(req, res, next) {
    try {
        const supplyItem = await postProductsInSupply(
            req.body,
            Number(req.params.id)
        );
        res.status(201).json(supplyItem);
    } catch(error) {
        next(error);
    }
}

export async function confirmSupplyController(req, res, next) {
    try {
        const supply = await confirmSupply(Number(req.params.id));
        res.status(200).json(supply);
    } catch(error) {
        next(error);
    }
}

export async function cancelSupplyController(req, res, next) {
    try {
        const supply = await cancelSupply(Number(req.params.id));
        res.status(200).json(supply);
    } catch(error) {
        next(error);
    }
}