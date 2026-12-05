import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const format = async (cart) => {
  await cart.populate('items.product', 'name price images stock status');
  const items = cart.items.filter((i) => i.product);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  return { _id: cart._id, items, subtotal };
};

const sameVariant = (a = {}, b = {}) => (a.size || '') === (b.size || '') && (a.color || '') === (b.color || '');

export const getCart = async (req, res, next) => {
  try {
    const cart = (await Cart.findOne({ user: req.user._id })) || new Cart({ user: req.user._id, items: [] });
    res.json({ cart: await format(cart) });
  } catch (err) {
    next(err);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const { productId, variant } = req.body;
    const quantity = Number(req.body.quantity) || 1;

    const product = await Product.findById(productId);
    if (!product || product.status !== 'active') return res.status(404).json({ message: 'Product not found' });
    if (product.stock < 1) return res.status(400).json({ message: 'Product is out of stock' });

    const cart = (await Cart.findOne({ user: req.user._id })) || new Cart({ user: req.user._id, items: [] });
    const existing = cart.items.find((i) => i.product.equals(product._id) && sameVariant(i.variant, variant));
    const newQty = (existing ? existing.quantity : 0) + quantity;

    if (newQty > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} left for ${product.name}` });
    }

    if (existing) existing.quantity = newQty;
    else cart.items.push({ product: product._id, quantity, variant });

    await cart.save();
    res.status(201).json({ cart: await format(cart) });
  } catch (err) {
    next(err);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const quantity = Number(req.body.quantity);
    const cart = await Cart.findOne({ user: req.user._id });
    const item = cart?.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: 'Cart item not found' });

    const product = await Product.findById(item.product);
    if (!product) return res.status(404).json({ message: 'Product no longer exists' });
    if (quantity > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} left for ${product.name}` });
    }

    item.quantity = quantity;
    await cart.save();
    res.json({ cart: await format(cart) });
  } catch (err) {
    next(err);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || !cart.items.id(req.params.itemId)) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    cart.items.pull(req.params.itemId);
    await cart.save();
    res.json({ cart: await format(cart) });
  } catch (err) {
    next(err);
  }
};