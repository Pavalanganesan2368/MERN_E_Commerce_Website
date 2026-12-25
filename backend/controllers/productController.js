import Product from "../model/Product.js";
import cloudinary from "../config/cloudinary.js";
import redis from "../config/redis.js";

export const allProductController = async (req, res) => {
  try {
    const products = await Product.find({}); //find All Products
    res.status(200).json({ products });
  } catch (error) {
    console.log(`Error in allProductController on productRoutes: ${error.message}`);
    return res.status(500).json({ message: "Internet Server Error" });
  }
}

export const featuresProductController = async (req, res) => {
  try {
    let featuredProducts = await redis.get("Featured_Products");
    if (featuredProducts) return res.json(JSON.parse(featuredProducts));

    // Fetch the product from mongodb If the redis not found.
    // lean() object is return the plain javascript object instead of mongodb document.
    // Which is good for performance
    featuredProducts = await Product.find({ isFeatured: true }).lean();

    if (!featuredProducts) return res.status(404).json({ message: "Features Product not found" });

    await redis.set('Featured_Products', JSON.stringify(featuredProducts));
    res.json(featuredProducts);
  } catch (error) {
    console.log(`Error in featuresProductController on productRoutes: ${error.message}`);
    return res.status(500).json({ message: "Internet Server Error" });
  }
}

export const createProductsController = async (req, res) => {
  try {
    const { productName, productDescription, productPrice, productImage, productCategory } = req.body;
    let cloudinaryResponse = null;
    if (productImage) {
      cloudinaryResponse = await cloudinary.uploader.upload(productImage, { folder: "products" });
    }

    const product = await Product.create({
      productName,
      productDescription,
      productPrice,
      productImage: cloudinaryResponse?.secure_url ? cloudinaryResponse.secure_url : "",
      productCategory
    });

    res.status(201).json(product);

  } catch (error) {
    console.log(`Error in createProductsController on productController : ${error.message}`);
    return res.status(500).json({ message: `Server Error: ${error.message}` });
  }
}

export const deleteProductController = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findById(id);

    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.productImage) {
      const publicId = product.productImage.split("/").pop().split(".")[0];
      try {
        await cloudinary.uploader.destroy(`products/${publicId}`);
        console.log("Deleted Image from Cloudinary");
      } catch (error) {
        console.log(`Error Deleted Image from cloudinary: ${error}`);
      }
    }

    await Product.findByIdAndDelete(id);
    res.json({ message: "Product Deleted Successfully" });
  } catch (error) {
    console.log(`Error in deleteProductController controller in productController.js: ${error.message}`);
    return res.status(500).json({ message: `Internet Server Error`, error: error.message });
  }
}

export const recommendatedProductController = async (req, res) => {
  try {
    const products = await Product.aggregate([
      {
        $sample: {
          size: 3
        }
      },

      {
        $project: {
          _id: 1,
          productName: 1,
          productDescription: 1,
          productImage: 1,
          productPrice: 1
        }
      }
    ]);

    res.json(products);
  } catch (error) {
    console.log(`Error in recommendatedProductController controller in productController.js: ${error.message}`);
    return res.status(500).json({ message: `Internet Server Error`, error: error.message });
  }
}

export const productCategoryController = async (req, res) => {
  const { category } = req.params;

  try {
    const categoryMap = {
      "jeans": "jean",
      "t-shirts": "t-shirt",
      "shoes": "shoe",
      "glasses": "glasses",
      "jackets": "jacket",
      "suits": "suit",
      "bags": "bag"
    };

    const targetCategory = categoryMap[category.toLowerCase()] || category;
    const products = await Product.find({ productCategory: targetCategory });
    res.json({ products });
  } catch (error) {
    console.log(`Error in productCategoryController controller in productController.js: ${error.message}`);
    return res.status(500).json({ message: `Internet Server Error`, error: error.message });
  }
}

export const toggleFeaturedProductController = async (req, res) => {
  try {
    const id =  req.params.id;
    const product = await Product.findById(id);

    if (product) {
      product.isFeatured = !product.isFeatured;
      const updatedProduct = await product.save();
      
      // Update Redis
      await updateFeaturedProductsCache();
      res.json(updatedProduct);
    
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    console.log(`Error in toggleFeaturedProductController in productController.js: ${error.message}`);
    return res.status(500).json({ message: `Internet Server Error`, error: error.message });
  }
}

async function updateFeaturedProductsCache () {
  try {
    const featuredProducts = await Product.find({ isFeatured: true }).lean();
    await redis.set("Featured_Products", JSON.stringify(featuredProducts));
  } catch (error) {
    console.log(`Error in updateFeaturedProductsCache: ${error.message}`);
    throw error;
  }
}