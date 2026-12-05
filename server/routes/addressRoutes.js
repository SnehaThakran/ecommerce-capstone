import { Router } from 'express';
import { body } from 'express-validator';
import { getAddresses, addAddress, updateAddress, deleteAddress } from '../controllers/addressController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

const rules = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  body('street').trim().notEmpty().withMessage('Street is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('pincode').matches(/^\d{6}$/).withMessage('Pincode must be 6 digits'),
];

router.get('/', getAddresses);
router.post('/', rules, validate, addAddress);
router.put('/:id', rules, validate, updateAddress);
router.delete('/:id', deleteAddress);

export default router;