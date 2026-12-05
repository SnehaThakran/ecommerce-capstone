import { Router } from 'express';
import { body } from 'express-validator';
import { getAllOrders, updateOrderStatus, getStats } from '../controllers/orderController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect, adminOnly);

router.get('/orders', getAllOrders);
router.put(
  '/orders/:id/status',
  [
    body('status')
      .isIn(['Placed', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'])
      .withMessage('Invalid status'),
  ],
  validate,
  updateOrderStatus
);
router.get('/stats', getStats);

export default router;