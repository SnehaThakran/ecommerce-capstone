import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const FREE_SHIPPING_ABOVE = 999;
const SHIPPING_FEE = 49;
const TAX_RATE = 0.05;

// Customer: checkout. Prices always come from the database, never from the client.
export const createOrder = async (req, res, next) => {
  try {
    const address = req.user.addresses.id(req.body.addressId);
    if (!address) return res.status(400).json({ message: 'Please select a valid delivery address' });

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    const items = cart ? cart.items.filter((i) => i.product) : [];
    if (items.length === 0) return res.status(400).json({ message: 'Your cart is empty' });

    for (const item of items) {
      if (item.product.status !== 'active') {
        return res.status(400).json({ message: `${item.product.name} is no longer available` });
      }
      if (item.product.stock < item.quantity) {
        return res.status(400).json({ message: `Only ${item.product.stock} left for ${item.product.name}` });
      }
    }

    const itemsSnapshot = items.map((i) => ({
      product: i.product._id,
      name: i.product.name,
      image: i.product.images[0],
      price: i.product.price,
      quantity: i.quantity,
      variant: i.variant,
    }));

    const subtotal = itemsSnapshot.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = subtotal > FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + shipping + tax;

    const order = await Order.create({
      user: req.user._id,
      addressSnapshot: address.toObject(),
      itemsSnapshot,
      totals: { subtotal, shipping, tax, total },
    });

    // Reduce stock only if enough is still available (guards against two buyers at once)
    for (const item of itemsSnapshot) {
      const updated = await Product.findOneAndUpdate(
        { _id: item.product, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } }
      );
      if (!updated) {
        await Order.findByIdAndDelete(order._id);
        return res.status(400).json({ message: `${item.name} just went out of stock` });
      }
    }

    cart.items = [];
    await cart.save();

    res.status(201).json({ order });
  } catch (err) {
    next(err);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
    res.json({ orders });
  } catch (err) {
    next(err);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    const isOwner = order.user.equals(req.user._id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You cannot view this order' });
    }
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// Customer: cancel own order (only before it ships)
export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (!order.user.equals(req.user._id)) {
      return res.status(403).json({ message: 'You cannot cancel this order' });
    }
    if (!['Placed', 'Confirmed'].includes(order.orderStatus)) {
      return res.status(400).json({ message: `Cannot cancel an order that is ${order.orderStatus}` });
    }

    for (const item of order.itemsSnapshot) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
    }
    order.orderStatus = 'Cancelled';
    await order.save();
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// Admin: all orders
export const getAllOrders = async (req, res, next) => {
  try {
    const filter = req.query.status ? { orderStatus: req.query.status } : {};
    const orders = await Order.find(filter).populate('user', 'name email').sort('-createdAt');
    res.json({ orders });
  } catch (err) {
    next(err);
  }
};

// Admin: update status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.orderStatus === 'Cancelled') {
      return res.status(400).json({ message: 'Cancelled orders cannot be updated' });
    }

    if (status === 'Cancelled') {
      for (const item of order.itemsSnapshot) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
      }
    }
    order.orderStatus = status;
    await order.save();
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// Admin: dashboard numbers
export const getStats = async (req, res, next) => {
  try {
    const [totalOrders, paidAgg, lowStock, byStatus] = await Promise.all([
      Order.countDocuments(),
      Order.aggregate([
        { $match: { paymentStatus: 'Paid', orderStatus: { $ne: 'Cancelled' } } },
        { $group: { _id: null, revenue: { $sum: '$totals.total' } } },
      ]),
      Product.find({ stock: { $lte: 5 } }).select('name stock').sort('stock').limit(10),
      Order.aggregate([{ $group: { _id: '$orderStatus', count: { $sum: 1 } } }]),
    ]);
    res.json({
      totalOrders,
      revenue: paidAgg[0]?.revenue || 0,
      lowStock,
      ordersByStatus: byStatus,
    });
  } catch (err) {
    next(err);
  }
};