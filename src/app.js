import express from "express";
import productRouter from "./routers/products.router.js";
import suppliersRouter from "./routers/suppliers.router.js";
import categoryRouter from "./routers/category.router.js";
import suppliesRouter from "./routers/supplies.router.js"

const app = express();
app.use(express.json());

app.use("/api/products", productRouter);
app.use("/api/suppliers", suppliersRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/supplies", suppliesRouter);

export default app;