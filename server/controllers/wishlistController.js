import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';

const load = async (userId) => {
  const wl = await Wishlist.findOne({ user: userId }).populate('products', 'name price images stock status');
  return wl ? wl.products : [];
};

export const getWishlist = async (req, res, next) => {
  try {
    res.json({ products: await load(req.user._id) });
  } catch (err) {
    next(err);
  }
};

export const addToWishlist = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { $addToSet: { products: product._id } },
      { upsert: true }
    );
    res.status(201).json({ products: await load(req.user._id) });
  } catch (err) {
    next(err);
  }
};

export const removeFromWishlist = async (req, res, next) => {
  try {
    await Wishlist.findOneAndUpdate({ user: req.user._id }, { $pull: { products: req.params.productId } });
    res.json({ products: await load(req.user._id) });
  } catch (err) {
    next(err);
  }
};