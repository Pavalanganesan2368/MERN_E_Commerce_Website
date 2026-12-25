import express from "express";
import { allProductController, createProductsController, deleteProductController, featuresProductController, productCategoryController, recommendatedProductController, toggleFeaturedProductController } from "../controllers/productController.js";
import { adminRoute, protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protectRoute, adminRoute, allProductController);
router.get("/featured", featuresProductController);
router.post("/", protectRoute, adminRoute, createProductsController);
router.patch("/:id", protectRoute, adminRoute, toggleFeaturedProductController);
router.delete("/:id", protectRoute, adminRoute, deleteProductController);
router.get("/recommendations", recommendatedProductController);
router.get("/category/:category", productCategoryController);

export default router;