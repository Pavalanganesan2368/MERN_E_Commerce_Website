import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Upload, Loader } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";
const categories = [
  "jean",
  "t-shirt",
  "shoe",
  "glasses",
  "jacket",
  "suit",
  "bag",
];

const CreateProductForm = () => {
  const [newProduct, setNewProduct] = useState({
    productName: "",
    productDescription: "",
    productPrice: "",
    productCategory: "", 
    productImage: "",
  });

  const { createProduct, loading } = useProductStore()

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProduct(newProduct);
      setNewProduct({ productName: "", productCategory: "", productDescription: "", productImage: "", productPrice: "" });
    } catch (error) {
      console.log("Error created in Product.");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setNewProduct({ ...newProduct, productImage: reader.result });
      }

      reader.readAsDataURL(file);
    } 
  }
  return (
    <motion.div
      className="bg-gray-800 shadow-lg rounded-lg p-8 mb-8 max-w-xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-2xl font-semibold mb-6 text-emerald-300">
        Create New Product
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="my-3">
          <label
            htmlFor="productName"
            className="block text-sm font-medium text-gray-300"
          >
            Product Name
          </label>

          <input
            type="text"
            id="productName"
            name="productName"
            value={newProduct.productName}
            onChange={(e) =>
              setNewProduct({ ...newProduct, productName: e.target.value })
            }
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
        </div>

        <div className="my-3">
          <label
            htmlFor="productDescription"
            className="block text-sm font-medium text-gray-300"
          >
            Product Description
          </label>

          <textarea
            type="text"
            id="productDescription"
            name="productDescription"
            value={newProduct.productDescription}
            rows={"3"}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                productDescription: e.target.value,
              })
            }
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
        </div>

        <div className="my-3">
          <label
            htmlFor="productPrice"
            className="block text-sm font-medium text-gray-300"
          >
            Product Price
          </label>

          <input
            type="number"
            id="productPrice"
            name="productPrice"
            value={newProduct.productPrice}
            step={"0.01"}
            onChange={(e) =>
              setNewProduct({ ...newProduct, productPrice: e.target.value })
            }
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            required
          />
        </div>

        <div className="my-3">
          <label
            htmlFor="productCategory"
            className="block text-sm font-medium text-gray-300"
          >
            Category
          </label>

          <select
            type="text"
            id="productCategory"
            name="productCategory"
            value={newProduct.productCategory}
            onChange={(e) =>
              setNewProduct({ ...newProduct, productCategory: e.target.value })
            }
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            required
          >
            <option value={""}>Select a Category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="my-3 flex items-center">
          <input
            type="file"
            id="productImage"
            name="productImage"
            className="sr-only"
            accept="image/*"
            onChange={handleImageChange}
          />

          <label
            htmlFor="productImage"
            className="cursor-pointer bg-gray-700 py-2 px-3 border border-gray-600 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-300 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
          >
            <Upload className="h-5 w-5 inline-block mr-2" />
            Upload Image
          </label>
          {newProduct.productImage && (
            <span className="ml-3 text-sm text-gray-400">
              Image Uploaded
            </span>
          )}
        </div>

        <button
					type='submit'
					className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md 
					shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 
					focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50'
					disabled={loading}
				>
					{loading ? (
						<>
							<Loader className='mr-2 h-5 w-5 animate-spin' aria-hidden='true' />
							Loading...
						</>
					) : (
						<>
							<PlusCircle className='mr-2 h-5 w-5' />
							Create Product
						</>
					)}
				</button>
      </form>
    </motion.div>
  );
};

export default CreateProductForm;
