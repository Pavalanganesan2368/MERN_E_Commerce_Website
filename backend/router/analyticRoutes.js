import express from "express"
import { adminRoute, protectRoute } from "../middleware/authMiddleware.js";
import { getAnalytic } from "../controllers/analyticController.js";

const router = express.Router()

router.get("/", protectRoute, adminRoute, getAnalytic);

export default router;