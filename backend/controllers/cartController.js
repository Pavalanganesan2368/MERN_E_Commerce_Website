import Product from "../model/Product.js";

export const addToCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;

    const existingItem = user.cartItem.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cartItem.push({ product: productId, quantity: 1 });
    }

    await user.save();

    res.status(200).json(user.cartItem);
  } catch (error) {
    console.log(
      `Error in addToCartController in cartController.js: ${error.message}`
    );

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const removeAllCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;
    
    if (!productId) user.cartItem = [];
    else user.cartItem = user.cartItem.filter((item) => item.product.toString() !== productId);

    await user.save();
    res.json(user.cartItem);
  } catch (error) {
    console.log(`Error in removeAllCartController in cartController.js : ${error.message}`);
    res.status(500).json({ message: "Internet Server Error" });
  }
}

export const updateCartController = async (req, res) => {
  try {
    const { id: productId } = req.params; //This is not a object of key value pair. This pattern help to rename which like the name you want { keyName: userValue }
    const { quantity } = req.body;
    const user = req.user;

    const existingItem = user.cartItem.find(item => item.product.toString() === productId);

    if (existingItem) {
      if (quantity === 0) {
        user.cartItem = user.cartItem.filter(item => item.product.toString() !== productId);
        await user.save();
        return res.json(user.cartItem);
      }

      existingItem.quantity = quantity;
      await user.save();
      res.json(user.cartItem);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    console.log(`Error in updateCartController in cartController.js : ${error.message}`);
    res.status(500).json({ message: "Internet Server Error" });
  }
}

export const getCartController = async (req, res) => {
  try {
    const products = await Product.find({ _id: { 
      $in: req.user.cartItem.map(item => item.product) 
    }});

    //Add the quantity for each products.

    const cartItems = products.map(product => {
      const item = req.user.cartItem.find(cartItem => cartItem.product.toString() === product.id);
      return { ...product.toJSON(), quantity: item.quantity };
    })

    res.json(cartItems);
  } catch (error) {
    console.log(`Error in getCartController in cartController.js: ${error.message}`);
    res.status(500).json({ message: "Internet Server Error" });
  }
}