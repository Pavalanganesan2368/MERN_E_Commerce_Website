import User from "../model/User.js";
import jwt from "jsonwebtoken";

export const protectRoute = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken)
      return res
        .status(401)
        .json({ message: "Unauthorized - No access token provided" });

    try {
      const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN);
      const user = await User.findById(decoded.userId).select("-userPassword");

      if (!user) return res.status(401).json({ message: "User not found" });

      req.user = user;
      next();
    } catch (error) {
      if (error.name === "TokenExpiredError") return res.status(401).json({ message: "User not found" });
      throw error;
    }
  } catch (error) {
    console.log(`Error in protectRoute in authMiddleware : ${error.message}`);
    return res.status(500).json({ message: "Internet Server Error" });
  }
};

export const adminRoute = async (req, res, next) => {
  if (req.user && req.user.role === "admin") next()
  else res.status(403).json({ message: "Access Denied - Admin only" });
}