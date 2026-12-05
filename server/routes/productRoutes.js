import { Router } from 'express';
import { body } from 'express-validator';
import {
  getProducts, getProduct, getAllProductsAdmin,
  createProduct, updateProduct, deleteProduct,
} from '../controllers/productController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const rules = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be 0 or more'),
  body('category').isMongoId().withMessage('Valid category is required'),
];

router.get('/', getProducts);
router.get('/admin/all', protect, adminOnly, getAllProductsAdmin);
router.get('/:id', getProduct);
router.post('/', protect, adminOnly, rules, validate, createProduct);
router.put('/:id', protect, adminOnly, rules, validate, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

export default router;