const Product = require('../models/Product');

// Get all products
exports.getProducts = async (req, res) => {
  const products = await Product.find({});
  res.json(products);
};

// Add new product
exports.addProduct = async (req, res) => {
  const { name, description, price, countInStock } = req.body;
  const product = new Product({ name, description, price, countInStock });
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};
