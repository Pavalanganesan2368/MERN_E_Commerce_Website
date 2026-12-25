import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

export const useCartStore = create((set, get) => ({
  cart: [],
  coupon: null,
  total: 0,
  subtotal: 0,
  isCouponApplied: false,

  getMyCoupon: async () => {
    try {
      const response = await axios.get("/coupons");
      set({ coupon: response.data });
    } catch (error) {
      console.error("Error fetch coupon: ", error);
    }
  },

  applyCoupon: async (code) => {
    try {
      const response = await axios.post("/coupons/validate", { code });
      set({ coupon: response.data, isCouponApplied: true });
      get().calculateTotals();
      toast.success("Coupon applied Successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to apply coupon");
    }
  },

  removeCoupon: () => {
    set({ coupon: null, isCouponApplied: false });
    get().calculateTotals();
    toast.success("Coupon Removed");
  },

  getCartItems: async () => {
    try {
      const response = await axios.get("/cart");
      set({
        cart: response.data,
      });

      get().calculateTotals();
    } catch (error) {
      set({
        cart: [],
        subtotal: 0,
        total: 0,
      });

      toast.error(
        error.response?.data?.message || "An Error Occurred"
      );
    }
  },

  clearCart: async () => {
    set({ cart: [], coupon: null, total: 0, subtotal: 0 });
  },

  addToCart: async (product) => {
    try {
      await axios.post("/cart", {
        productId: product._id,
      });

      set((state) => {
        const existingItem = state.cart.find(
          (item) => item._id === product._id
        );

        const newCart = existingItem
          ? state.cart.map((item) =>
              item._id === product._id
                ? {
                    ...item,
                    quantity: item.quantity + 1,
                  }
                : item
            )
          : [
              ...state.cart,
              {
                ...product,
                quantity: 1,
              },
            ];

        return {
          cart: newCart,
        };
      });

      // Calculate AFTER updating cart
      get().calculateTotals();

      toast.success("Product added successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An Error Occurred"
      );
    }
  },

  removeFromCart: async (productId) => {
    try {
      await axios.delete("/cart", {
        data: { productId },
      });

      set((state) => ({
        cart: state.cart.filter(
          (item) => item._id !== productId
        ),
      }));

      get().calculateTotals();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An Error Occurred"
      );
    }
  },

  updateQuantity: async (productId, quantity) => {
    try {
      if (quantity <= 0) {
        await get().removeFromCart(productId);
        return;
      }

      await axios.put(`/cart/${productId}`, {
        quantity,
      });

      set((state) => ({
        cart: state.cart.map((item) =>
          item._id === productId
            ? {
                ...item,
                quantity,
              }
            : item
        ),
      }));

      get().calculateTotals();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to update quantity"
      );
    }
  },

  calculateTotals: () => {
    const { cart, coupon, isCouponApplied } = get();

    const subtotal = cart.reduce(
      (sum, item) =>
        sum +
        Number(item.productPrice || 0) *
          Number(item.quantity || 0),
      0
    );

    let total = subtotal;

    if (coupon && isCouponApplied) {
      const discount =
        subtotal *
        (Number(coupon.discountPercentage || 0) / 100);

      total = subtotal - discount;
    }

    set({
      subtotal,
      total,
    });
  },
}));