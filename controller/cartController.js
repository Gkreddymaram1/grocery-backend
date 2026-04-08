const Cart = require("../models/Cart");
const Product = require("../models/Products");
const User = require("../models/User");


// ✅ ADD TO CART
exports.addTocart = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId, quantity } = req.body;

    if (!productId || quantity < 1) {
      return res.status(400).json({ msg: "Please provide valid data" });
    }

    const productExists = await Product.findById(productId);
    if (!productExists) {
      return res.status(404).json({ msg: "Product not found" });
    }

    let cart = await Cart.findOne({ user: userId });

    // ✅ create cart
    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [{ product: productId, quantity }]
      });

      const populatedCart = await Cart.findById(cart._id)
        .populate("items.product");

      return res.json({
        success: true,
        message: "Cart created & product added",
        cart: populatedCart
      });
    }

    // ✅ check item exists
    const itemsIndex = cart.items.findIndex(
      item => item.product.toString() === productId.toString()
    );

    if (itemsIndex > -1) {
      cart.items[itemsIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity }); // ✅ FIXED
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("items.product");

    res.json({
      success: true,
      message: "Product added successfully",
      cart: updatedCart   // ✅ IMPORTANT
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};


// ✅ GET CART
exports.getCartItems = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.userId })
      .populate("items.product")
      .populate("user", "email");

    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }

    res.json({
      success: true,
      cart
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};


// ✅ REMOVE FROM CART
exports.removeFromCart = async (req, res) => {
  try {
    const updatedCart = await Cart.findOneAndUpdate(
      { user: req.userId },
      {
        $pull: {
          items: { product: req.params.productId }
        }
      },
      { new: true }
    ).populate("items.product");

    if (!updatedCart) {
      return res.status(404).json({ msg: "Cart not found" });
    }

    res.json({
      success: true,
      message: "Product removed successfully",
      cart: updatedCart
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};


exports.updateQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // ✅ validation
    if (!productId || quantity < 0) {
      return res.status(400).json({ msg: "Invalid data" });
    }

    const cart = await Cart.findOne({ user: req.userId });

    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }

    // ✅ find item
    const item = cart.items.find(
      item => item.product.toString() === productId.toString()
    );

    if (!item) {
      return res.status(404).json({ msg: "Product not in cart" });
    }

    // ✅ if quantity = 0 → remove item
    if (quantity === 0) {
      cart.items = cart.items.filter(
        item => item.product.toString() !== productId.toString()
      );

      await cart.save();

      const updatedCart = await Cart.findById(cart._id)
        .populate("items.product");

      return res.json({
        success: true,
        message: "Product removed",
        cart: updatedCart
      });
    }

    // ✅ update quantity
    item.quantity = quantity;

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("items.product");

    res.json({
      success: true,
      message: "Quantity updated",
      cart: updatedCart
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};