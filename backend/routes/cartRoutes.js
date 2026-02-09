import express from "express";

import { addToCart, getCartItem, removeFromCart } from "../controllers/cartController.js";

import { validateCartItem } from "../middlewares/validationMiddleware.js";


const router = express.Router();

router.get("/", getCartItem);
router.post("/", validateCartItem, addToCart);
router.delete("/:productId", removeFromCart);

export default router;
