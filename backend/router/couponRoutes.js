import express from "express";
import { protectRoute } from "../middleware/authMiddleware.js";
import { getCouponController, validateCouponController } from "../controllers/couponController.js";

const router = express.Router();

router.get("/", protectRoute, getCouponController);
router.post("/validate", protectRoute, validateCouponController);

export default router;