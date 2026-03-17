const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  try {
    const {
      customerName, mobile, address, paymentMethod,
      slices, quantity, subtotal, discount, extraCharge, platformFee, totalPrice,
    } = req.body;

    if (!customerName || customerName.trim().length < 2) {
      return res.status(400).json({ error: 'Customer name must be at least 2 characters.' });
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ error: 'Enter a valid 10-digit Indian mobile number.' });
    }
    if (!address || address.trim().length < 10) {
      return res.status(400).json({ error: 'Address must be at least 10 characters.' });
    }
    if (!['UPI', 'Cash', 'COD', 'Net Banking'].includes(paymentMethod)) {
      return res.status(400).json({ error: 'Invalid payment method.' });
    }
    if (!slices || slices.length < 2) {
      return res.status(400).json({ error: 'Burger must have at least bread + one filling.' });
    }
    if (quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be at least 1.' });
    }

    const order = new Order({
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      address: address.trim(),
      paymentMethod,
      slices,
      quantity,
      subtotal,
      discount,
      extraCharge,
      platformFee,
      totalPrice,
    });

    const saved = await order.save();
    res.status(201).json({ success: true, order: saved });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
