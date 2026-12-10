import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import productRouter from "./routers/products.router.js";
import suppliersRouter from "./routers/suppliers.router.js";
import categoryRouter from "./routers/category.router.js";
import suppliesRouter from "./routers/supplies.router.js";
import movementRouter from "./routers/movement.router.js";
import stockRouter from "./routers/stock.router.js";
import authRouter from "./routers/auth.router.js";
import usersRouter from "./routers/users.router.js";
import { errorMiddleware }  from "./middleware/error.middleware.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/products", productRouter);
app.use("/api/suppliers", suppliersRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/supplies", suppliesRouter);
app.use("/api/movements", movementRouter);
app.use("/api/stock", stockRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);

app.use(errorMiddleware);
export default app;