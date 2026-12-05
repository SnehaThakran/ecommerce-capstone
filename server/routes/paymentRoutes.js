import { Router } from 'express';
import { body } from 'express-validator';
import { mockPayment } from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post(
  '/mock',
  protect,
  [
    body('orderId').isMongoId().withMessage('Valid order is required'),
    body('outcome').isIn(['success', 'failure']).withMessage('Outcome must be success or failure'),
  ],
  validate,
  mockPayment
);

export default router;