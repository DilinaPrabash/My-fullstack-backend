import express from "express";

import { getProducts, saveProduct, deleteProduct } from "../controllers/productController.js";

const productRouter = express.Router();         

productRouter.get("/", getProducts);
productRouter.post("/", saveProduct);
productRouter.delete("/:productId", deleteProduct);

export default productRouter;

//ekh file ekakh thiyennh puluwn ekh default ekai


//api roots kiyanne mewath

//localhost5000 withark thibboth ekath hamh ekakmh dannh baneh ema nisa subroot kadannh rotes kiyalh wenhmh hadh athah
//.js kiyanh ekh default enneh nathh emh nisa ekh aniwh dannh