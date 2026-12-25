import Coupon from "../model/Coupon.js";

export const getCouponController = async (req, res) => {
  try {
    const coupon = await Coupon.findOne({ userId: req.user._id, isActive: true });
    res.json(coupon || null);
  } catch (error) {
    console.log(`Error in getCouponController on couponController.js : ${error.message}`);
    return res.status(500).json({ message: "Intenet Server Error" });
  }
}

export const validateCouponController = async (req, res) => {
  try {
    const { code } = req.body;
    const coupon = await Coupon.findOne({ code: code, userId: req.user._id, isActive: true });

    if (!coupon) return res.status(404).json({ message: "Coupon not found" });
    if (coupon.expirationDate < new Date()) {
      coupon.isActive = false;
      await coupon.save();
      return res.status(404).json({ message: "Coupon Expires" });
    }

    res.json({
      message: "Coupon is valid",
      code: coupon.code,
      discountPercentage: coupon.discountPercentage
    })
  } catch (error) {
    console.log(`Error in validateCouponController on couponController.js : ${error.message}`);
    return res.status(500).json({ message: "Intenet Server Error" });
  }
}