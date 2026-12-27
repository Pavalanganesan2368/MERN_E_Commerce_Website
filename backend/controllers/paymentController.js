import { stripe } from "../config/stripe.js";
import Coupon from "../model/Coupon.js";
import Order from "../model/Order.js";
import User from "../model/User.js";

export const checkoutController = async (req, res) => {
  try {
    const { products, couponCode } = req.body;
    if (!Array.isArray(products) || products.length === 0)
      return res.status(400).json({ error: "Invalid or empty products array" });

    let totalAmount = 0;

    const lineItems = products.map((product) => {
      const amount = Math.round(Number(product.productPrice) * 100); // stripe wants you to send in the format of cents => $10 * 100 = $1000
      const quantity = product.quantity || 1;
      totalAmount += amount * quantity;

      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.productName,
            images: [product.productImage],
          },
          unit_amount: amount,
        },
        quantity,
      };
    });

    let coupon = null;
    if (couponCode) {
      coupon = await Coupon.findOne({
        code: couponCode,
        userId: req.user._id,
        isActive: true,
      });
      if (coupon) {
        totalAmount -= Math.round(
          (totalAmount * coupon.discountPercentage) / 100,
        );
      }
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
      discounts: coupon
        ? [
            {
              coupon: await createStripeCoupon(coupon.discountPercentage),
            },
          ]
        : [],

      metadata: {
        userId: req.user._id.toString(),
        couponCode: couponCode || "",
        products: JSON.stringify(
          products.map((p) => ({
            id: p._id,
            quantity: p.quantity,
            price: p.productPrice,
          })),
        ),
      },
    });

    if (totalAmount >= 20000) {
      await createNewCoupon(req.user._id);
    }

    return res.status(200).json({
      id: session.id,
      url: session.url,
      totalAmount: totalAmount / 100,
    });
  } catch (error) {
    console.log(
      `Error in checkoutController on paymentController.js : ${error.message}`,
    );
    return res.status(500).json({ message: "Internet Server Error" });
  }
};

export const checkoutSuccessController = async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) {
      return res.status(400).json({ message: "Session ID is required" });
    }

    const existingOrder = await Order.findOne({ stripeSessionId: sessionId });
    if (existingOrder) {
      return res.status(200).json({
        success: true,
        message: "Order already processed.",
        orderId: existingOrder._id,
      });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return res.status(400).json({ message: "Payment not completed" });
    }

    if (session.metadata.couponCode) {
      await Coupon.findOneAndUpdate(
        {
          code: session.metadata.couponCode,
          userId: session.metadata.userId,
        },
        {
          isActive: false,
        },
      );
    }

    // create a new order
    const products = JSON.parse(session.metadata.products);
    const newOrder = new Order({
      user: session.metadata.userId,
      products: products.map((product) => ({
        product: product.id,
        quantity: product.quantity,
        price: product.price,
      })),
      totalAmount: session.amount_total / 100, //convert from cents to dollars
      stripeSessionId: sessionId,
    });

    await newOrder.save();
    await User.findByIdAndUpdate(session.metadata.userId, { cartItem: [] });

    res.status(200).json({
      success: true,
      message:
        "Payment successfully, order created and coupon deactivated if used.",
      orderId: newOrder._id,
    });
  } catch (error) {
    console.log(
      `Error in checkoutSuccessController in paymentController.js : ${error.message}`,
    );
    return res.status(500).json({ message: "Internet Server Error" });
  }
};

async function createStripeCoupon(discountPercentage) {
  const coupon = await stripe.coupons.create({
    percent_off: discountPercentage,
    duration: "once",
  });

  return coupon.id;
}

async function createNewCoupon(userId) {
  await Coupon.findOneAndDelete({ userId: userId });
  const newCoupon = new Coupon({
    code: "GIFT" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    discountPercentage: 10,
    expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), //30 Days from now
    userId: userId,
  });

  await newCoupon.save();

  return newCoupon;
}
