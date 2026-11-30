import { get } from "node:http";
import {
    getStock,
    getLowStock,
    getStockById

} from "../services/stock.services.js";

export async function getStockController(req, res, next) {
    try {
        const stock = await getStock();
        res.status(200).json(stock);
    } catch(error) {
        next(error);
    }
}

export async function getLowStockController(req, res, next) {
    try {
        const lowstock = await getLowStock();
        res.status(200).json(lowstock);
    } catch(error) {
        next(error);
    }
}

export async function getStockByIdController(req, res, next) {
    try {
        const id = Number(req.params.productId);
        const stock = await getStockById(id);
        if(!stock) {
            return res.status(404).json({
                    message: "Такого товара нету"
            });
        }

        res.status(200).json(stock);
    } catch(error) {
        next(error);
    }
}
