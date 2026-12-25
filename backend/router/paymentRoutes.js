import express from "express";
import { protectRoute } from "../middleware/authMiddleware.js";
import { checkoutController, checkoutSuccessController } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create-checkout-session", protectRoute, checkoutController);
router.post("/checkout-success", protectRoute, checkoutSuccessController);

export default router;