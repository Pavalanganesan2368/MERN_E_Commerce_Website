import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true
  },

  productDescription: {
    type: String,
    required: true,
  },

  productPrice: {
    type: Number,
    min: 0,
    required: true
  },

  productImage: {
    type: String,
    required: [true, "Image is required"]
  },

  productCategory: {
    type: String,
    required: true
  },

  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const Product = mongoose.model("Product", productSchema);
export default Product;