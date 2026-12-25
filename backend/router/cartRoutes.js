import express from "express";
import { addToCartController, getCartController, removeAllCartController, updateCartController } from "../controllers/cartController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protectRoute, getCartController);
router.post("/", protectRoute, addToCartController);
router.delete("/", protectRoute, removeAllCartController);
router.put("/:id", protectRoute, updateCartController);

export default router;