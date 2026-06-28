// backend/src/routes/payment.routes.js
const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const Order = require('../models/Order');

// PayHere payment initiation
router.post('/initiate', async (req, res) => {
  try {
    const { orderId, amount, firstName, lastName, email, phone, address } = req.body;

    // Get credentials from environment variables
    const merchantId = process.env.PAYHERE_MERCHANT_ID || '1236584';
    const merchantSecret = process.env.PAYHERE_SECRET || 'Mjc3OTEzMzQ0ODIxNzQwNzAyOTYyNjYzODAwOTgzMTQyNDY1MzY2MQ==';
    
    // Format amount (must be 2 decimal places)
    const formattedAmount = Number(amount).toFixed(2);
    
    // Generate hash (must be UPPERCASE MD5)
    // Format: merchant_id + order_id + amount + currency + first_name + last_name + email
    const hashString = `${merchantId}${orderId}${formattedAmount}LKR${firstName}${lastName}${email}`;
    const hash = crypto
      .createHash('md5')
      .update(hashString + merchantSecret)
      .digest('hex')
      .toUpperCase();

    console.log('🔑 Generated Hash:', hash);
    console.log('📝 Hash String:', hashString);
    console.log('💰 Amount:', formattedAmount);
    console.log('🆔 Order ID:', orderId);
    console.log('🏪 Merchant ID:', merchantId);
    console.log('🔐 Merchant Secret (first 4 chars):', merchantSecret.substring(0, 4) + '...');

    // Prepare payment data for PayHere
    const paymentData = {
      merchant_id: merchantId,
      order_id: orderId,
      amount: formattedAmount,
      currency: 'LKR',
      first_name: firstName,
      last_name: lastName || 'Customer',
      email: email,
      phone: phone || '0712345678',
      address: address || 'Colombo',
      city: 'Colombo',
      country: 'Sri Lanka',
      hash: hash,
      return_url: `http://localhost:3000/order-confirmation/${orderId}`,
      cancel_url: 'http://localhost:3000/cart',
      notify_url: 'http://localhost:5000/api/payment/notify'
    };

    console.log('📤 Payment Data:', JSON.stringify(paymentData, null, 2));

    res.json({
      ...paymentData,
      sandboxUrl: 'https://sandbox.payhere.lk/pay/checkout'
    });
  } catch (error) {
    console.error('❌ Payment initiation error:', error);
    res.status(500).json({ 
      message: 'Payment initiation failed', 
      error: error.message 
    });
  }
});

// PayHere webhook/notification
router.post('/notify', async (req, res) => {
  try {
    console.log('📥 Payment notification received');
    console.log('📦 Request body:', req.body);
    
    const {
      merchant_id,
      order_id,
      payment_id,
      payhere_amount,
      payhere_currency,
      status_code,
      md5sig
    } = req.body;

    const merchantSecret = process.env.PAYHERE_SECRET || 'YOUR_SECRET_HERE';
    const hashString = `${merchant_id}${order_id}${payhere_amount}${payhere_currency}${status_code}`;
    const generatedHash = crypto
      .createHash('md5')
      .update(hashString + merchantSecret)
      .digest('hex')
      .toUpperCase();

    console.log('🔑 Generated hash:', generatedHash);
    console.log('📥 Received hash:', md5sig);

    if (generatedHash !== md5sig) {
      console.log('❌ Hash verification failed');
      return res.status(400).json({ message: 'Invalid signature' });
    }

    const order = await Order.findById(order_id);
    if (!order) {
      console.log('❌ Order not found:', order_id);
      return res.status(404).json({ message: 'Order not found' });
    }

    if (status_code === '2') {
      order.paymentStatus = 'paid';
      order.status = 'confirmed';
      order.paymentId = payment_id;
      await order.save();
      console.log('✅ Payment successful for order:', order_id);
    } else {
      order.paymentStatus = 'failed';
      order.status = 'cancelled';
      await order.save();
      console.log('❌ Payment failed for order:', order_id, 'Status code:', status_code);
    }

    res.status(200).json({ message: 'Payment notification processed' });
  } catch (error) {
    console.error('❌ Payment notification error:', error);
    res.status(500).json({ 
      message: 'Payment notification failed', 
      error: error.message 
    });
  }
});

// Test payment endpoint (for development)
router.post('/test-payment', async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    order.paymentStatus = 'paid';
    order.status = 'confirmed';
    await order.save();
    
    console.log('✅ Test payment successful for order:', orderId);
    res.json({ 
      success: true, 
      message: 'Payment successful (test mode)',
      orderId: order._id 
    });
  } catch (error) {
    console.error('❌ Test payment error:', error);
    res.status(500).json({ message: 'Error processing test payment' });
  }
});

module.exports = router;