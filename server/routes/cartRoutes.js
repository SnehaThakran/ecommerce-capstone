import { Router } from 'express';
import { body } from 'express-validator';
import { getCart, addToCart, updateCartItem, removeCartItem } from '../controllers/cartController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

router.get('/', getCart);
router.post(
  '/',
  [
    body('productId').isMongoId().withMessage('Valid product is required'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  ],
  validate,
  addToCart
);
router.put(
  '/:itemId',
  [body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')],
  validate,
  updateCartItem
);
router.delete('/:itemId', removeCartItem);

export default router;