import express from "express";
import { createProduct, getAllProducts, getProduct, deleteProduct } from "../controller/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const routes = express.Router();

routes.get("/products", getAllProducts)
routes.get('/products/:id', getProduct);
routes.post('/products/create', verifyToken, createProduct);
routes.delete('/products/:id', verifyToken, deleteProduct);

export default routes;