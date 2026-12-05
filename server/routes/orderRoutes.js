import { Router } from 'express';
import { body } from 'express-validator';
import { createOrder, getMyOrders, getOrder, cancelOrder } from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

router.post(
  '/',
  [body('addressId').isMongoId().withMessage('Delivery address is required')],
  validate,
  createOrder
);
router.get('/my', getMyOrders);
router.get('/:id', getOrder);
router.put('/:id/cancel', cancelOrder);

export default router;