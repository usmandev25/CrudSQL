import { Router } from "express";
import { deleteProduct, getOneProduct, getProduct, patchProduct, postProduct } from "./product.controller";

const router = Router()

router.post("/products", postProduct)
router.get("/products", getProduct)
router.delete("/products/:id", deleteProduct)
router.get("/products/:id", getOneProduct)
router.patch("/products/id", patchProduct)

export default router
