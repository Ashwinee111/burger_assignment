const mongoose = require('mongoose');

const sliceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    paymentMethod: {
      type: String,
      required: true,
      enum: ['UPI', 'Cash', 'COD', 'Net Banking'],
    },
    slices: { type: [sliceSchema], required: true },
    quantity: { type: Number, required: true, min: 1 },
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    extraCharge: { type: Number, default: 0 },
    platformFee: { type: Number, default: 10 },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Confirmed', 'Preparing', 'Delivered', 'Cancelled'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
