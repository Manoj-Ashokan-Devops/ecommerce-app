const express = require('express');
const router = express.Router();
const { getProducts, addProduct } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getProducts).post(protect, addProduct);

module.exports = router;
