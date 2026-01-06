const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [
    {
      name: String,
      qty: Number,
      price: Number,
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }
    }
  ],
  totalPrice: Number,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
