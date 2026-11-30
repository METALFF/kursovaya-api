import { 
    getMovements,
    getMovementsById,
    getMovementsByProductId

 } from "../services/movements.services.js"
 
export async function getMovementsController(req, res, next) {
    try {
        const movement = await getMovements();
        if (!movement) {
            return res.status(404).json({
                message: "Движение не найдено"
            });
        }
        res.status(200).json(movement);
    } catch(error) {
        next(error);
    }
}

export async function getMovementsByIdController(req, res, next) {
    try {
        const id = Number(req.params.id);
        const movement = await getMovementsById(id);
        if (!movement) {
            return res.status(404).json({
                message: "Движение не найдено"
            });
        }
        res.status(200).json(movement);
    } catch(error) {
        next(error);
    }
}

export async function getMovementsByProductIdController(req, res, next) {
    try {
        const productId = Number(req.params.productId);
        const movement = await getMovementsByProductId(productId);
        if (!movement) {
            return res.status(404).json({
                message: "Движение не найдено"
            });
        }
        res.status(200).json(movement);
    } catch(error) {
        next(error);
    }
}