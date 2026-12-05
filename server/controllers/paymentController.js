import Order from '../models/Order.js';

export const mockPayment = async (req, res, next) => {
  try {
    const { orderId, outcome } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (!order.user.equals(req.user._id)) {
      return res.status(403).json({ message: 'You cannot pay for this order' });
    }
    if (order.orderStatus === 'Cancelled') {
      return res.status(400).json({ message: 'This order was cancelled' });
    }
    if (order.paymentStatus === 'Paid') {
      return res.status(400).json({ message: 'This order is already paid' });
    }

    if (outcome === 'success') {
      order.paymentStatus = 'Paid';
      order.orderStatus = 'Confirmed';
    } else {
      order.paymentStatus = 'Failed';
    }
    await order.save();

    res.json({
      order,
      message: outcome === 'success' ? 'MOCK PAYMENT SUCCESSFUL (test mode)' : 'MOCK PAYMENT FAILED (test mode)',
    });
  } catch (err) {
    next(err);
  }
};