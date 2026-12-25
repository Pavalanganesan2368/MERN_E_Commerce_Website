import express from 'express';
import { signUpController, loginController, logoutController, refreshToken, getProfileController } from'../controllers/authController.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/signup", signUpController);
router.post("/login", loginController);
router.post("/logout", logoutController);
router.post("/refresh-token", refreshToken);
router.get("/profile", protectRoute, getProfileController);

export default router;